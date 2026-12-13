---
title: How pseudo-terminals work on Linux
description: What a PTY is, how a program runs a shell inside one, and how TermExplorer does it with portable-pty.
publishedAt: 2026-12-13
category: Systems Programming
tags: [linux, pty, rust, c]
relatedProjects: [termexplorer]
featured: true
diagram:
  - boundary: TermExplorer
    steps: [Key event, Bytes for the terminal, vt100 screen]
  - boundary: Kernel
    trust: true
    steps: [PTY master, Line discipline, PTY slave]
  - boundary: Child process
    steps: [Shell and its programs]
diagramCaption: Keys become bytes written to the master. The kernel passes them through the line discipline to the slave that the shell reads, and output travels back the same way.
toConfirm:
  - Whether writing to the PTY from the application loop is a deliberate choice. A child that stops reading could block that write.
  - Whether the unbounded output channel is acceptable, or whether a limit is planned.
  - Whether the Alt-key handling of non-ASCII characters is a known bug. The code casts the character to one byte.
  - Publication date and title.
---

A terminal program such as a shell expects to talk to a terminal. It asks how wide the screen is, expects Ctrl+C to interrupt, and changes behaviour when its output is a pipe. A program that wants to host a shell, such as a terminal emulator, an SSH server or TermExplorer, has to provide something that behaves like that terminal. On Linux that is a pseudo-terminal.

## TTY and PTY

A TTY is the kernel's terminal device. Between the program and the device sits the line discipline, which can buffer a line until Enter, echo typed characters and turn Ctrl+C into a signal.

A pseudo-terminal is a pair of devices with no hardware behind them:

| End    | Held by             | Purpose                                         |
| ------ | ------------------- | ----------------------------------------------- |
| Master | the hosting program | writes keystrokes, reads output                 |
| Slave  | the shell           | looks like an ordinary terminal at `/dev/pts/N` |

## A small example in C

This program opens a pair, sets the window size, reports the device and size from the slave side and prints what arrives at the master.

```c
#define _XOPEN_SOURCE 600
#define _DEFAULT_SOURCE
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/ioctl.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int master = posix_openpt(O_RDWR | O_NOCTTY);
    if (master < 0 || grantpt(master) != 0 || unlockpt(master) != 0) {
        perror("open pty");
        return 1;
    }
    struct winsize size = {.ws_row = 30, .ws_col = 100};
    ioctl(master, TIOCSWINSZ, &size);

    pid_t pid = fork();
    if (pid < 0) {
        perror("fork");
        return 1;
    }
    if (pid == 0) {
        setsid(); /* new session, so the slave can become the controlling terminal */
        int slave = open(ptsname(master), O_RDWR);
        if (slave < 0) _exit(126);
        ioctl(slave, TIOCSCTTY, 0);
        dup2(slave, 0);
        dup2(slave, 1);
        dup2(slave, 2);
        close(slave);
        close(master);
        execlp("sh", "sh", "-c", "echo \"device: $(tty)\"; echo \"size: $(stty size)\"", (char *)NULL);
        _exit(127);
    }

    char buf[4096];
    ssize_t n;
    /* Linux reports EIO, not EOF, once the last slave descriptor closes. */
    while ((n = read(master, buf, sizeof buf)) > 0) fwrite(buf, 1, (size_t)n, stdout);
    close(master);
    waitpid(pid, NULL, 0); /* reap the child, or it stays a zombie */
    return 0;
}
```

Compiled with `gcc -Wall -Wextra -std=c11`, it printed this on the machine used to write this article. The device number varies.

```text
device: /dev/pts/2
size: 30 100
```

Three details matter:

- `setsid()` starts a new session, and `TIOCSCTTY` makes the slave its controlling terminal. Job control and Ctrl+C depend on that.
- The parent's read loop ends when the slave side closes. On Linux that is reported as an `EIO` error instead of end-of-file.
- `waitpid()` collects the exit status. Without it the finished child remains a zombie until the parent exits.

## How TermExplorer does it

TermExplorer uses the `portable-pty` crate instead of calling these functions itself. All paths below refer to commit `220c51f`.

**Spawning** (`src/shell/pty.rs`). It takes the shell from `SHELL`, falls back to `/bin/bash` if that path does not exist, opens a pair with the pane's size, sets `TERM=xterm-256color` and spawns the shell on the slave. The slave handle is dropped when the function returns, so the host does not keep the slave open.

**Reading.** A dedicated thread reads the master in 4096-byte chunks and sends each chunk, tagged with a session id, over an unbounded Tokio channel. The thread ends on end-of-file, on a read error or when the receiver is gone.

```rust title="src/shell/pty.rs (excerpt)"
match reader.read(&mut buf) {
    Ok(0) => break,
    Ok(n) => {
        if tx.send((session_id, buf[..n].to_vec())).is_err() {
            break;
        }
    }
    Err(_) => break,
}
```

**Interpreting output** (`src/shell/session.rs`, `terminal_screen.rs`). Output is a stream of text mixed with escape sequences. A `vt100` parser turns it into a grid of cells that ratatui can draw, with 10,000 lines of scrollback. The session also keeps the last 1 MiB of raw bytes, and watches for the OSC 7 sequence that reports the shell's working directory.

**Input** (`src/shell/input.rs`). Key events are translated back into the bytes a terminal would send: Ctrl+A to Ctrl+Z become bytes 1 to 26, arrows become sequences such as `ESC [ A`, and Alt plus a key sends `ESC` followed by the character.

## Window resizing

The size lives in the kernel. Setting it with `TIOCSWINSZ` causes a `SIGWINCH` signal to the foreground process group, which is how full-screen programs know to redraw. On resize TermExplorer updates both sides for every session: the `vt100` screen and the PTY (`src/shell/manager.rs`, `resize_all`). The width follows the window; the height comes from the configured terminal height.

## Lifecycle and cleanup

Dropping a session kills the child and then waits for it (`impl Drop for TerminalSession`). Closing a tab or clearing all sessions therefore cleans up through ownership, without a separate shutdown list.

```rust title="src/shell/session.rs (excerpt)"
impl Drop for TerminalSession {
    fn drop(&mut self) {
        let _ = self.pty.child.kill();
        let _ = self.pty.child.wait();
    }
}
```

## Limits visible in the code

- The output channel is unbounded, so a command that prints faster than the interface consumes can grow memory.
- Input is written synchronously with `write_all`.
- Alt combined with a non-ASCII character is cast to a single byte and would be sent incorrectly.

These are readings of the source at that commit, not reproduced failures.

## References

- `pty(7)`, `termios(3)`, `ioctl_tty(2)` and `credentials(7)` manual pages.
- [TermExplorer `src/shell`](https://github.com/jyothiprajith1323/TermExplorer/tree/220c51f/src/shell)

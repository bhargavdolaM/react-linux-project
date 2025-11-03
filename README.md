# React Linux System Monitor

## Overview

This project is a web-based user interface that simulates a Linux remote system management tool. It provides a terminal-like interface where you can run commands to monitor and manage a set of *simulated* system processes.

The application is built with React and TypeScript and features a dynamic, mock-process environment. A key feature is the `analyze` command, which uses the Google Gemini API to provide an AI-powered analysis of any given process, offering insights into its function and resource usage.

---

## What is a PID?

In operating systems like Linux, a **PID** stands for **Process Identifier**. Every time a program or a command starts running, the system assigns it a unique number called a PID.

Think of it like an ID card for a running application. This unique number allows the system (and you!) to keep track of each process individually. You use the PID to tell the system exactly which process you want to interact with—whether you want to get more information about it (`proc`), see what files it has open (`lsfd`), or stop it from running (`kill`).

---

## How It Works

This application simulates a real Linux environment but does not run on an actual C++ backend. Here’s a breakdown of the core components:

-   **Mock Process Generation:** The application starts with a list of randomly generated processes. To make the simulation feel alive, this list is constantly updated: processes change their CPU and memory usage, some are terminated, and new ones are spawned periodically.
-   **Command Execution:** When you type a command into the terminal and press Enter, the input is parsed and handled by a command executor service.
-   **React-based Output:** Instead of plain text, the output for each command is a dedicated React component. This allows for rich, well-formatted, and interactive results, such as tables, progress bars, and styled text.
-   **Gemini API Integration:** The `analyze <PID>` command sends the details of the selected process to the Google Gemini API. It asks the AI to act as a Linux expert and provide a summary, analysis, and potential troubleshooting tips for that process.

---

## Features & Available Commands

Here is a list of all the commands you can use in this terminal:

| Command         | Description                                                                 |
| --------------- | --------------------------------------------------------------------------- |
| `ps`            | List all currently running (simulated) processes.                           |
| `proc <PID>`    | Get detailed CPU, memory, and other information for a specific process.     |
| `kill <PID>`    | Terminate a process by its PID, removing it from the list.                  |
| `top`           | Show the top 10 most CPU-intensive processes.                               |
| `lsfd <PID>`    | List the open file descriptors for a specific process.                      |
| `analyze <PID>` | Get an AI-powered analysis of a process (requires Gemini API key).          |
| `help`          | Display the list of available commands.                                     |
| `clear`         | Clear all previous commands and output from the terminal screen.            |

---

## How to Use the Monitor

Because the process list is a dynamic simulation, you can't just guess a PID. You need to get a valid one from the current list.

**Step 1: List the processes**
First, run either the `ps` or `top` command to see what is currently running.

```sh
ps
```

**Step 2: Choose a PID**
From the output, pick a PID from the first column for a process you want to inspect. Let's say you see a process with PID `1025`.

**Step 3: Run a command with the PID**
Now you can use that PID with other commands.

-   **To see process details:**
    ```sh
    proc 1025
    ```

-   **To get an AI analysis:**
    ```sh
    analyze 1025
    ```

-   **To terminate the process:**
    ```sh
    kill 1025
    ```
    After running `kill`, if you run `ps` again, you will see that the process with PID `1025` is no longer in the list.

---

## Screenshots

*(You can add your own screenshots of the application in action here.)*

**Welcome Screen & Help Command:**
[Drag and drop your screenshot here]

---

**Listing Processes (`ps` command):**
[Drag and drop your screenshot here]

---

**Viewing Process Details (`proc <PID>` command):**
[Drag and drop your screenshot here]

---

**AI-Powered Analysis (`analyze <PID>` command):**
[Drag and drop your screenshot here]

---
**output**
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)



export interface Process {
    pid: number;
    user: string;
    cpu: number;
    mem: number;
    vsz: number;
    rss: number;
    tty: string;
    stat: string;
    start: string;
    time: string;
    command: string;
}

export interface FileDescriptor {
    fd: string;
    type: string;
    object: string;
}

export interface CommandOutput {
    command: string;
    output: React.ReactNode;
    timestamp: string;
}

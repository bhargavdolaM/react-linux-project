
import type { Process, FileDescriptor } from '../types';

const users = ['root', 'www-data', 'user', 'mysql', 'systemd', 'node'];
const commands = ['/usr/sbin/apache2 -k start', 'mysqld', 'node /var/www/app.js', 'sshd: user [priv]', 'systemd --user', 'gnome-shell', 'chrome', 'code', 'dockerd'];
const ttys = ['?', 'tty1', 'pts/0', 'pts/1'];
const stats = ['Ss', 'S', 'R', 'I', 'Z', 'T'];

let nextPid = 1000;

export const generateMockProcesses = (count: number): Process[] => {
    const processes: Process[] = [];
    for (let i = 0; i < count; i++) {
        const mem = parseFloat((Math.random() * 5).toFixed(1));
        const vsz = Math.floor(Math.random() * 2000000) + 50000;
        const rss = Math.floor(vsz / (Math.random() * 3 + 2));
        processes.push({
            pid: nextPid++,
            user: users[Math.floor(Math.random() * users.length)],
            cpu: parseFloat((Math.random() * 20).toFixed(1)),
            mem,
            vsz,
            rss,
            tty: ttys[Math.floor(Math.random() * ttys.length)],
            stat: stats[Math.floor(Math.random() * stats.length)],
            start: new Date(Date.now() - Math.random() * 1000 * 3600 * 24).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            time: `${Math.floor(Math.random() * 10)}:${(Math.floor(Math.random() * 60)).toString().padStart(2, '0')}`,
            command: commands[Math.floor(Math.random() * commands.length)],
        });
    }
    return processes;
};

export const generateMockFileDescriptors = (pid: number): FileDescriptor[] => {
    const descriptors: FileDescriptor[] = [];
    const count = Math.floor(Math.random() * 10) + 3;
    const types = ['cwd', 'rtd', 'txt', 'mem', 'REG', 'DIR', 'CHR', 'FIFO', 'unix'];

    for (let i = 0; i < count; i++) {
        descriptors.push({
            fd: i.toString(),
            type: types[Math.floor(Math.random() * types.length)],
            object: `/var/log/syslog` || `/proc/${pid}/fd/${i}` || '/dev/null',
        });
    }

    return descriptors;
};

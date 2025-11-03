
import React from 'react';

const commands = [
    { cmd: 'ps', desc: 'List all running processes.' },
    { cmd: 'proc <PID>', desc: 'Get CPU and memory usage for a specific process.' },
    { cmd: 'kill <PID>', desc: 'Terminate a process by its PID.' },
    { cmd: 'top', desc: 'Show the top 10 CPU-consuming processes.' },
    { cmd: 'lsfd <PID>', desc: 'List open file descriptors for a process.' },
    { cmd: 'analyze <PID>', desc: 'Get an AI-powered analysis of a process (requires Gemini API key).' },
    { cmd: 'help', desc: 'Display this help menu.' },
    { cmd: 'clear', desc: 'Clear the terminal screen.' },
];

export const HelpOutput: React.FC = () => {
    return (
        <div className="text-[#a9b1d6]">
            <h2 className="text-[#89b4fa] font-bold mb-2">Available Commands:</h2>
            <ul>
                {commands.map(({ cmd, desc }) => (
                    <li key={cmd} className="flex">
                        <span className="w-40 text-[#c0caf5]">{cmd}</span>
                        <span className="flex-1">{desc}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

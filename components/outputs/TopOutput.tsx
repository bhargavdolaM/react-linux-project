
import React from 'react';
import type { Process } from '../../types';

interface TopOutputProps {
    processes: Process[];
}

export const TopOutput: React.FC<TopOutputProps> = ({ processes }) => {
    const topProcesses = [...processes]
        .sort((a, b) => b.cpu - a.cpu)
        .slice(0, 10);

    return (
        <div className="text-[#a9b1d6] text-sm whitespace-pre">
            <h3 className="text-lg font-bold text-green-400 mb-2">Top 10 CPU Consumers</h3>
            <div className="font-bold text-[#89b4fa] grid grid-cols-[80px_80px_60px_60px_1fr] gap-4">
                <span>PID</span>
                <span>USER</span>
                <span>%CPU</span>
                <span>%MEM</span>
                <span>COMMAND</span>
            </div>
             <div className="mt-1">
                {topProcesses.map((p) => (
                    <div key={p.pid} className="grid grid-cols-[80px_80px_60px_60px_1fr] gap-4 hover:bg-[#2c3043]">
                        <span className="text-green-400">{p.pid}</span>
                        <span>{p.user}</span>
                        <span className="font-bold text-red-400">{p.cpu.toFixed(1)}</span>
                        <span className={p.mem > 2 ? 'text-yellow-400' : ''}>{p.mem.toFixed(1)}</span>
                        <span className="truncate">{p.command}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

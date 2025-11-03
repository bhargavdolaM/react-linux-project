
import React from 'react';
import type { Process } from '../../types';

interface PsOutputProps {
    processes: Process[];
}

export const PsOutput: React.FC<PsOutputProps> = ({ processes }) => {
    return (
        <div className="text-[#a9b1d6] text-sm whitespace-pre">
            <div className="font-bold text-[#89b4fa] grid grid-cols-[80px_80px_60px_60px_1fr] gap-4">
                <span>PID</span>
                <span>USER</span>
                <span>%CPU</span>
                <span>%MEM</span>
                <span>COMMAND</span>
            </div>
            <div className="max-h-96 overflow-y-auto mt-1">
                {processes.map((p) => (
                    <div key={p.pid} className="grid grid-cols-[80px_80px_60px_60px_1fr] gap-4 hover:bg-[#2c3043]">
                        <span className="text-green-400">{p.pid}</span>
                        <span>{p.user}</span>
                        <span className={p.cpu > 10 ? 'text-red-400' : ''}>{p.cpu.toFixed(1)}</span>
                        <span className={p.mem > 2 ? 'text-yellow-400' : ''}>{p.mem.toFixed(1)}</span>
                        <span className="truncate">{p.command}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

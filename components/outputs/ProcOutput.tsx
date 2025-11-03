
import React from 'react';
import type { Process } from '../../types';

interface ProcOutputProps {
    process: Process;
}

const InfoRow: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
    <div className="grid grid-cols-3">
        <span className="text-[#89b4fa] font-bold">{label}:</span>
        <span className="col-span-2 text-[#c0caf5]">{value}</span>
    </div>
);

const ProgressBar: React.FC<{ value: number }> = ({ value }) => {
    const width = Math.min(100, Math.max(0, value));
    let color = 'bg-green-500';
    if (width > 50) color = 'bg-yellow-500';
    if (width > 80) color = 'bg-red-500';

    return (
        <div className="w-full bg-gray-700 rounded-full h-2.5">
            <div className={`${color} h-2.5 rounded-full`} style={{ width: `${width}%` }}></div>
        </div>
    );
};

export const ProcOutput: React.FC<ProcOutputProps> = ({ process }) => {
    return (
        <div className="p-2 border border-gray-600 rounded-md bg-[#2c3043] max-w-lg">
            <h3 className="text-lg font-bold text-green-400 mb-2">Process Details (PID: {process.pid})</h3>
            <div className="space-y-1">
                <InfoRow label="Command" value={process.command} />
                <InfoRow label="User" value={process.user} />
                <InfoRow label="Status" value={process.stat} />
                {/* FIX: Corrected component name from Info-Row to InfoRow. JSX component names cannot contain hyphens. */}
                <InfoRow label="Started" value={process.start} />
                <InfoRow label="CPU Time" value={process.time} />
                <InfoRow label="Virtual Mem (VSZ)" value={`${(process.vsz / 1024).toFixed(0)} KB`} />
                <InfoRow label="Resident Mem (RSS)" value={`${(process.rss / 1024).toFixed(0)} KB`} />
            </div>
            <div className="mt-4 space-y-2">
                <div>
                    <span className="text-[#89b4fa]">CPU Usage: {process.cpu.toFixed(1)}%</span>
                    <ProgressBar value={process.cpu} />
                </div>
                <div>
                    <span className="text-[#89b4fa]">Memory Usage: {process.mem.toFixed(1)}%</span>
                    <ProgressBar value={process.mem} />
                </div>
            </div>
        </div>
    );
};

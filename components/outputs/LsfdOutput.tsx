
import React from 'react';
import type { FileDescriptor } from '../../types';

interface LsfdOutputProps {
    pid: number;
    fds: FileDescriptor[];
}

export const LsfdOutput: React.FC<LsfdOutputProps> = ({ pid, fds }) => {
    return (
        <div className="text-[#a9b1d6] text-sm whitespace-pre">
            <h3 className="text-lg font-bold text-green-400 mb-2">Open File Descriptors for PID: {pid}</h3>
            <div className="font-bold text-[#89b4fa] grid grid-cols-[80px_80px_1fr] gap-4">
                <span>FD</span>
                <span>TYPE</span>
                <span>OBJECT</span>
            </div>
            <div className="max-h-60 overflow-y-auto mt-1">
                {fds.map((fd) => (
                    <div key={fd.fd} className="grid grid-cols-[80px_80px_1fr] gap-4 hover:bg-[#2c3043]">
                        <span className="text-yellow-400">{fd.fd}</span>
                        <span>{fd.type}</span>
                        <span className="truncate">{fd.object}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

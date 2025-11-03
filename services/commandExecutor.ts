
import React from 'react';
import type { Process } from '../types';
import { generateMockFileDescriptors } from '../utils/mockData';
import { analyzeProcessWithGemini } from './geminiService';

// Output Components
import { PsOutput } from '../components/outputs/PsOutput';
import { ProcOutput } from '../components/outputs/ProcOutput';
import { TopOutput } from '../components/outputs/TopOutput';
import { LsfdOutput } from '../components/outputs/LsfdOutput';
import { HelpOutput } from '../components/outputs/HelpOutput';
import { AnalyzeOutput } from '../components/outputs/AnalyzeOutput';

// FIX: Replaced JSX syntax with React.createElement to prevent parsing errors in this .ts file.
// Using JSX requires a .tsx file extension.
const TextOutput: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    React.createElement('div', { className: "whitespace-pre-wrap text-red-400" }, children)
);

export const executeCommand = async (
    command: string,
    processes: Process[],
    setProcesses: React.Dispatch<React.SetStateAction<Process[]>>
): Promise<React.ReactNode> => {
    const [cmd, ...args] = command.trim().split(/\s+/);

    switch (cmd.toLowerCase()) {
        case 'ps':
            return React.createElement(PsOutput, { processes });
        case 'proc': {
            const pid = parseInt(args[0], 10);
            if (isNaN(pid)) return React.createElement(TextOutput, null, "Usage: proc <PID>");
            const process = processes.find(p => p.pid === pid);
            return process ? React.createElement(ProcOutput, { process }) : React.createElement(TextOutput, null, `Error: Process with PID ${pid} not found.`);
        }
        case 'kill': {
            const pid = parseInt(args[0], 10);
            if (isNaN(pid)) return React.createElement(TextOutput, null, "Usage: kill <PID>");
            const processExists = processes.some(p => p.pid === pid);
            if (!processExists) return React.createElement(TextOutput, null, `Error: Process with PID ${pid} not found.`);
            setProcesses(prev => prev.filter(p => p.pid !== pid));
            return React.createElement('div', { className: "text-green-400" }, `Process ${pid} terminated.`);
        }
        case 'top':
            return React.createElement(TopOutput, { processes });
        case 'lsfd': {
            const pid = parseInt(args[0], 10);
            if (isNaN(pid)) return React.createElement(TextOutput, null, "Usage: lsfd <PID>");
            const process = processes.find(p => p.pid === pid);
            if (!process) return React.createElement(TextOutput, null, `Error: Process with PID ${pid} not found.`);
            const fds = generateMockFileDescriptors(pid);
            return React.createElement(LsfdOutput, { pid, fds });
        }
        case 'analyze': {
            const pid = parseInt(args[0], 10);
            if (isNaN(pid)) return React.createElement(TextOutput, null, "Usage: analyze <PID>");
            const process = processes.find(p => p.pid === pid);
            if (!process) return React.createElement(TextOutput, null, `Error: Process with PID ${pid} not found.`);
            const analysisPromise = analyzeProcessWithGemini(process);
            return React.createElement(AnalyzeOutput, { process, analysisPromise });
        }
        case 'help':
            return React.createElement(HelpOutput, null);
        case 'clear':
            return null; // Special command handled by Terminal component
        case '':
            return React.createElement('div');
        default:
            return React.createElement(TextOutput, null, `Command not found: ${cmd}. Type 'help' for a list of commands.`);
    }
};

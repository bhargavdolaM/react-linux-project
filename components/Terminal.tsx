
import React, { useState, useRef, useEffect } from 'react';
import type { Process, CommandOutput } from '../types';
import { executeCommand } from '../services/commandExecutor';

interface TerminalProps {
    processes: Process[];
    setProcesses: React.Dispatch<React.SetStateAction<Process[]>>;
}

const TerminalHeader: React.FC = () => (
    <div className="bg-[#1e1e2e] p-3 flex items-center border-b border-gray-700">
        <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex-grow text-center text-sm text-gray-400">
            user@react-linux: ~
        </div>
    </div>
);

const Prompt: React.FC = () => (
    <div className="flex-shrink-0">
        <span className="text-[#89b4fa]">user@react-linux</span>
        <span className="text-[#c0caf5]">:</span>
        <span className="text-[#a9b1d6]">~</span>
        <span className="text-[#c0caf5]">$</span>
    </div>
);

export const Terminal: React.FC<TerminalProps> = ({ processes, setProcesses }) => {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [outputs, setOutputs] = useState<CommandOutput[]>([]);
    const endOfTerminalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endOfTerminalRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [outputs]);
    
    useEffect(() => {
      const welcomeMessage = {
        command: "Welcome",
        output: (
          <div className="text-green-400">
            <p>Welcome to the React Linux System Monitor!</p>
            <p>Type 'help' to see a list of available commands.</p>
          </div>
        ),
        timestamp: new Date().toLocaleTimeString()
      };
      setOutputs([welcomeMessage]);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    };

    const handleKeyDown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const trimmedInput = input.trim();
            if (trimmedInput === '') {
                setOutputs(prev => [...prev, { command: '', output: <div/>, timestamp: new Date().toLocaleTimeString() }]);
                setInput('');
                return;
            };

            if (trimmedInput.toLowerCase() === 'clear') {
                setOutputs([]);
            } else {
                const result = await executeCommand(trimmedInput, processes, setProcesses);
                setOutputs(prev => [...prev, { command: trimmedInput, output: result, timestamp: new Date().toLocaleTimeString() }]);
            }

            if (trimmedInput && !history.includes(trimmedInput)) {
                setHistory(prev => [...prev, trimmedInput]);
            }
            setHistoryIndex(history.length);
            setInput('');
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (history.length > 0) {
                const newIndex = historyIndex <= 0 ? 0 : historyIndex - 1;
                setInput(history[newIndex] || '');
                setHistoryIndex(newIndex);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex < history.length - 1) {
                const newIndex = historyIndex + 1;
                setInput(history[newIndex]);
                setHistoryIndex(newIndex);
            } else {
                setInput('');
                setHistoryIndex(history.length);
            }
        }
    };

    return (
        <div className="flex flex-col h-full">
            <TerminalHeader />
            <div className="flex-grow p-4 overflow-y-auto" onClick={() => document.getElementById('terminal-input')?.focus()}>
                {outputs.map((out, index) => (
                    <div key={index} className="mb-4">
                        <div className="flex items-center space-x-2">
                           <Prompt />
                           <span className="text-white">{out.command}</span>
                        </div>
                        <div className="mt-1">{out.output}</div>
                    </div>
                ))}
                <div className="flex items-center space-x-2">
                    <Prompt />
                    <input
                        id="terminal-input"
                        type="text"
                        value={input}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        className="flex-grow bg-transparent border-none outline-none text-[#c0caf5] caret-[#c0caf5]"
                        autoFocus
                    />
                </div>
                <div ref={endOfTerminalRef} />
            </div>
        </div>
    );
};

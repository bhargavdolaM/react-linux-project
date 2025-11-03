
import React, { useState, useEffect } from 'react';
import { Terminal } from './components/Terminal';
import type { Process } from './types';
import { generateMockProcesses } from './utils/mockData';

const App: React.FC = () => {
  const [processes, setProcesses] = useState<Process[]>([]);

  useEffect(() => {
    // Initialize with mock data
    setProcesses(generateMockProcesses(50));

    // Simulate process changes over time
    const interval = setInterval(() => {
      setProcesses(currentProcesses => 
        currentProcesses.map(p => {
            if (Math.random() < 0.1) { // 10% chance to change
                return {
                    ...p,
                    cpu: Math.min(100, Math.max(0, p.cpu + (Math.random() * 4 - 2))),
                    mem: Math.min(100, Math.max(0, p.mem + (Math.random() * 2 - 1))),
                }
            }
            return p;
        }).filter(() => Math.random() > 0.005) // 0.5% chance for a process to terminate
      );
      
      if (Math.random() < 0.05) { // 5% chance to spawn a new process
        setProcesses(current => [...current, ...generateMockProcesses(1)]);
      }

    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#1a1b26] text-[#c0caf5] min-h-screen font-mono flex flex-col items-center justify-center p-4">
       <main className="w-full h-[95vh] max-w-6xl bg-[#24283b] rounded-lg shadow-2xl overflow-hidden border border-gray-700">
        <Terminal processes={processes} setProcesses={setProcesses} />
       </main>
    </div>
  );
};

export default App;

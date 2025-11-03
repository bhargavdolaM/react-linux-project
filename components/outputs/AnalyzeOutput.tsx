
import React, { useState, useEffect } from 'react';
import type { Process } from '../../types';

interface AnalyzeOutputProps {
    process: Process;
    analysisPromise: Promise<string>;
}

export const AnalyzeOutput: React.FC<AnalyzeOutputProps> = ({ process, analysisPromise }) => {
    const [analysis, setAnalysis] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        analysisPromise
            .then(result => {
                setAnalysis(result);
            })
            .catch(err => {
                console.error(err);
                setError("Failed to fetch analysis.");
            });
    }, [analysisPromise]);

    const renderMarkdown = (text: string) => {
        return text
            .split('\n')
            .map((line, index) => {
                if (line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.')) {
                    return <p key={index} className="mt-2">{line}</p>;
                }
                if (line.startsWith('- ')) {
                    return <p key={index} className="pl-4">{line}</p>;
                }
                return <p key={index}>{line}</p>;
            });
    };

    return (
        <div className="p-2 border border-purple-500 rounded-md bg-[#2c3043] max-w-2xl">
            <h3 className="text-lg font-bold text-purple-400 mb-2 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0110 5a3 3 0 012.598 4.5H13a1 1 0 110 2h-1.402A3.001 3.001 0 017 10a1 1 0 112 0 1 1 0 001 1h2a1 1 0 110 2h-2a1 1 0 00-1 1v.5a1 1 0 11-2 0V14a3 3 0 015.196-2.5H13a1 1 0 110-2h-.402A3.001 3.001 0 0110 7z" clipRule="evenodd" />
                </svg>
                AI Analysis for {process.command} (PID: {process.pid})
            </h3>
            {analysis === null && !error && (
                <div className="flex items-center space-x-2 text-gray-400">
                    <div className="w-4 h-4 border-2 border-dashed rounded-full animate-spin border-purple-400"></div>
                    <span>Analyzing with Gemini...</span>
                </div>
            )}
            {error && <div className="text-red-400">{error}</div>}
            {analysis && (
                <div className="text-[#a9b1d6] prose prose-invert prose-sm max-w-none">
                    {renderMarkdown(analysis)}
                </div>
            )}
        </div>
    );
};

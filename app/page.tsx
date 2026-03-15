'use client';

import { useState } from 'react';
import { PromptInput } from '@/components/PromptInput';
import { PatchDisplay } from '@/components/PatchDisplay';
import { LoadingState } from '@/components/LoadingState';
import { ModulesList } from '@/components/ModulesList';
import { getActiveModules } from '@/lib/moduleStatus';
import type { SynthPatch } from '@/lib/types';

export default function Home() {
  const [patch, setPatch] = useState<SynthPatch | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (prompt: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate patch');
      }

      setPatch(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate patch');
    } finally {
      setIsLoading(false);
    }
  };

  const activeModules = patch ? getActiveModules(patch) : new Set<string>();

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex">
      {/* Left Sidebar - Modules List */}
      <ModulesList activeModules={activeModules} />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-8">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              SynthGen
            </h1>
            <p className="text-gray-400 text-lg">
              AI-Powered Synth Patch Generator
            </p>
          </header>

          <div className="mb-12">
            <PromptInput onGenerate={handleGenerate} isLoading={isLoading} />
          </div>

          {error && (
            <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-900/20 border border-red-800 rounded-lg text-red-400 text-center">
              {error}
            </div>
          )}

          {isLoading && <LoadingState />}

          {!isLoading && patch && (
            <div className="animate-in fade-in duration-500">
              <PatchDisplay patch={patch} />
            </div>
          )}

          {!isLoading && !patch && !error && (
            <div className="text-center text-gray-500 py-12">
              <p>Enter a prompt above to generate a synth patch</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

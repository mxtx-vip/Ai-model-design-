
import React from 'react';
import { DirectorResponse } from '../types';

interface ResultViewProps {
  data: DirectorResponse;
}

export const ResultView: React.FC<ResultViewProps> = ({ data }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Overview Card */}
      <section className="bg-slate-900/50 rounded-xl border border-silk p-6">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-serif-sc text-slate-200">Creative Context / 创意分析</h2>
          <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400 font-mono">
            {data.ipContext}
          </span>
        </div>
        <p className="text-slate-300 leading-relaxed font-serif-sc whitespace-pre-wrap">
          {data.emotionalAnalysis}
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LoRA & Technical */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900/50 rounded-xl border border-silk p-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">LoRA Stack Layers</h3>
            <ul className="space-y-3">
              <li className="flex flex-col">
                <span className="text-[10px] text-slate-500 uppercase">World</span>
                <span className="text-sm font-mono text-cyan-400">{data.loraLayers.world}</span>
              </li>
              <li className="flex flex-col">
                <span className="text-[10px] text-slate-500 uppercase">Faction</span>
                <span className="text-sm font-mono text-purple-400">{data.loraLayers.faction}</span>
              </li>
              <li className="flex flex-col">
                <span className="text-[10px] text-slate-500 uppercase">Individual</span>
                <span className="text-sm font-mono text-pink-400">{data.loraLayers.individual}</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-900/50 rounded-xl border border-silk p-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Generation Meta</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-slate-500 uppercase">Steps</span>
                <p className="font-mono text-lg">{data.technicalSuggestions.steps}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase">CFG Scale</span>
                <p className="font-mono text-lg">{data.technicalSuggestions.cfg}</p>
              </div>
              <div className="col-span-2">
                <span className="text-[10px] text-slate-500 uppercase">Sampler</span>
                <p className="font-mono text-sm truncate">{data.technicalSuggestions.sampling}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Prompts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/50 rounded-xl border border-silk p-6 relative group">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Master Prompt (SD-Ready)</h3>
            <button 
              onClick={() => copyToClipboard(data.mainPrompt)}
              className="absolute top-6 right-6 text-xs text-slate-500 hover:text-white transition-colors"
            >
              COPY
            </button>
            <p className="text-slate-300 font-mono text-sm bg-black/40 p-4 rounded-lg border border-slate-800">
              {data.mainPrompt}
            </p>
          </div>

          <div className="bg-slate-900/50 rounded-xl border border-silk p-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Negative Prompt</h3>
            <p className="text-slate-500 font-mono text-xs italic">
              {data.negativePrompt}
            </p>
          </div>
        </div>
      </div>

      {/* Storyboard Table */}
      <section className="bg-slate-900/50 rounded-xl border border-silk overflow-hidden">
        <div className="p-6 border-b border-silk bg-slate-800/30">
          <h2 className="text-xl font-serif-sc text-slate-200">Storyboard Sequence / 分镜规划</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-xs uppercase tracking-widest text-slate-500 border-b border-silk bg-slate-900/80">
              <tr>
                <th className="px-6 py-3 font-medium">Shot</th>
                <th className="px-6 py-3 font-medium">Composition & Visual Focus</th>
                <th className="px-6 py-3 font-medium">Emotion</th>
                <th className="px-6 py-3 font-medium">Lighting</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-silk">
              {data.storyboard.map((shot) => (
                <tr key={shot.shotNumber} className="hover:bg-slate-800/20 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-400">#{shot.shotNumber}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-200">{shot.visualFocus}</p>
                    <p className="text-xs text-slate-400 mt-1">{shot.description}</p>
                  </td>
                  <td className="px-6 py-4 text-xs">
                    <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-slate-300 italic">
                      {shot.emotionalKeyword}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-400">{shot.lighting}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

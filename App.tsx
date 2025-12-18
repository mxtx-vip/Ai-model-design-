
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ResultView } from './components/ResultView';
import { generateDirectorPlan } from './services/geminiService';
import { DirectorResponse } from './types';

const App: React.FC = () => {
  const [concept, setConcept] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<DirectorResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!concept.trim()) return;

    setIsGenerating(true);
    setError(null);
    try {
      const plan = await generateDirectorPlan(concept);
      setResult(plan);
    } catch (err) {
      console.error(err);
      setError('An error occurred while communicating with the creative director. Please check your concept or try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const examplePrompts = [
    "Xie Lian and Hua Cheng on the ox cart, sunset, quiet conversation.",
    "Wei Wuxian playing Chenqing on a moonlit night, Gusu clouds.",
    "Lan Wangji waiting in the snow at Jingshi, silent yearning.",
    "A meeting in Sinners' Pit, heavy shadows and red silk."
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Input Section */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-serif-sc font-bold text-slate-100">Direct Your Vision</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Enter a scene concept, emotional beat, or character interaction. 
                Our Creative Director system will analyze the IP context (TGCF/MDZS) 
                and generate a professional storyboard and prompt strategy.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative group">
                <textarea
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  placeholder="Describe your scene concept here... e.g., 'Hua Cheng giving his eye to the kiln...'"
                  className="w-full h-48 bg-slate-900 border border-silk rounded-xl p-6 text-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400 transition-all resize-none font-serif-sc placeholder:text-slate-600"
                />
                <div className="absolute bottom-4 right-4 text-[10px] text-slate-600 uppercase tracking-widest font-mono">
                  Conceptual Input
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {examplePrompts.map((p, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setConcept(p)}
                    className="text-[10px] uppercase tracking-tighter px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-400 border border-silk rounded transition-colors"
                  >
                    {p.slice(0, 30)}...
                  </button>
                ))}
              </div>

              <button
                type="submit"
                disabled={isGenerating || !concept.trim()}
                className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center space-x-3 
                  ${isGenerating 
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-slate-200 to-slate-400 text-ink hover:scale-[1.02] shadow-xl shadow-white/5'
                  }`}
              >
                {isGenerating ? (
                  <>
                    <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Analyzing Vision...</span>
                  </>
                ) : (
                  <span>Initiate Direction</span>
                )}
              </button>
            </form>

            {error && (
              <div className="p-4 bg-red-900/20 border border-red-900/50 rounded-lg text-red-400 text-xs">
                {error}
              </div>
            )}
          </div>

          {/* Right: Results Section */}
          <div className="lg:col-span-7">
            {result ? (
              <ResultView data={result} />
            ) : (
              <div className="h-full min-h-[400px] border border-dashed border-silk rounded-2xl flex flex-col items-center justify-center text-slate-600 p-8 text-center space-y-4">
                <div className="w-16 h-16 border border-slate-700 rounded-full flex items-center justify-center">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                   </svg>
                </div>
                <div>
                  <h3 className="text-lg font-serif-sc font-medium text-slate-400">Planning Table Empty</h3>
                  <p className="text-xs max-w-xs mx-auto mt-2">Submit a concept on the left to generate a storyboard and technical prompt blueprint.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;

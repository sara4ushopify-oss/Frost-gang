
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { AppState, QuizQuestion, Character } from './types';
import { CHARACTERS, INITIAL_STORY } from './constants';
import { generateQuizQuestions } from './services/geminiService';
import QuizView from './components/QuizView';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('HOME');
  const [loading, setLoading] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState<QuizQuestion[] | null>(null);
  const [storyProgress, setStoryProgress] = useState(INITIAL_STORY);
  const [showResult, setShowResult] = useState<{ score: number, total: number } | null>(null);

  const startQuiz = async (theme: string) => {
    setLoading(true);
    setAppState('ADVENTURE');
    try {
      const questions = await generateQuizQuestions(theme);
      setActiveQuiz(questions);
    } catch (err) {
      alert("Oops! The mountain path is blocked. Try again in a minute.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuizComplete = (score: number) => {
    setShowResult({ score, total: activeQuiz?.length || 0 });
    setActiveQuiz(null);
  };

  return (
    <Layout activeTab={appState} onTabChange={setAppState}>
      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
          <div className="relative">
            <div className="w-24 h-24 border-8 border-amber-100 border-t-amber-800 rounded-full animate-spin"></div>
            <i className="fa-solid fa-mountain absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl text-amber-800"></i>
          </div>
          <h2 className="text-2xl font-bold text-amber-900 italic">"Focus, guys! We're brainstorming..."</h2>
          <p className="text-amber-600 animate-pulse">Robbie is checking the facts, John is thinking of snacks.</p>
        </div>
      ) : activeQuiz ? (
        <QuizView 
          questions={activeQuiz} 
          onComplete={handleQuizComplete} 
          onCancel={() => setActiveQuiz(null)}
        />
      ) : showResult ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in space-y-8">
          <div className="w-32 h-32 bg-amber-100 rounded-full flex items-center justify-center text-5xl text-amber-600 shadow-inner">
             {showResult.score === showResult.total ? '🏆' : '✨'}
          </div>
          <div>
            <h2 className="text-3xl font-bold text-amber-900">Adventurer's Report</h2>
            <p className="text-amber-700 text-xl mt-2">
              You scored {showResult.score} out of {showResult.total}!
            </p>
          </div>
          <p className="max-w-md text-amber-600 italic">
            {showResult.score === showResult.total 
              ? "Sara is impressed! You're ready for the Frostfang Peaks expedition."
              : "John says don't worry about it! Have some cocoa and let's try again."}
          </p>
          <button 
            onClick={() => setShowResult(null)}
            className="px-8 py-3 bg-amber-800 text-white rounded-full font-bold shadow-lg hover:bg-amber-700 transition-all"
          >
            Back to Base Camp
          </button>
        </div>
      ) : (
        <div className="space-y-12 pb-12">
          {appState === 'HOME' && (
            <>
              <section className="text-center space-y-4">
                <div className="inline-block bg-amber-100 px-4 py-1 rounded-full text-amber-800 text-sm font-bold tracking-widest uppercase mb-2">
                  Willow Creek Community
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-amber-950 leading-tight">
                  The Café & <span className="text-amber-600 italic underline decoration-amber-200 underline-offset-8">The Rival</span>
                </h2>
                <p className="text-lg text-amber-800 max-w-2xl mx-auto leading-relaxed">
                  Join Sara and her friends in the Willow Creek Café as they race against Christina to create the ultimate quiz book!
                </p>
              </section>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {CHARACTERS.map(char => (
                  <div key={char.name} className="bg-white p-6 rounded-3xl shadow-lg border-2 border-amber-50 hover:border-amber-200 transition-all hover:-translate-y-2 group">
                    <div className={`${char.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                      <i className={`fa-solid ${char.icon}`}></i>
                    </div>
                    <h3 className="text-xl font-bold text-amber-900">{char.name}</h3>
                    <p className="text-amber-500 text-xs font-bold uppercase tracking-wider mb-2">{char.role}</p>
                    <p className="text-sm text-amber-700 leading-relaxed">{char.description}</p>
                  </div>
                ))}
              </div>

              <section className="bg-amber-900 rounded-[3rem] p-10 text-white relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                  <div className="space-y-6 flex-1">
                    <h2 className="text-3xl font-bold italic">"We need a real adventure."</h2>
                    <p className="text-amber-100 leading-relaxed text-lg">
                      Christina is already at the park testing her scary questions. We can't let her win!
                    </p>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => startQuiz('Frostfang Peaks')}
                        className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-2xl font-bold shadow-xl transition-all flex items-center gap-2 group"
                      >
                        Explore Peaks
                        <i className="fa-solid fa-mountain-sun group-hover:translate-x-1 transition-transform"></i>
                      </button>
                      <button 
                        onClick={() => startQuiz('Magic Dragons & Flying Carpets')}
                        className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-2xl font-bold shadow-xl transition-all"
                      >
                        John's Ideas
                      </button>
                    </div>
                  </div>
                  <div className="flex-shrink-0 bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 hidden md:block w-72">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-red-400 rounded-full flex items-center justify-center">
                        <i className="fa-solid fa-ghost"></i>
                      </div>
                      <span className="font-bold text-red-200">Christina's Lead</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full mb-2">
                      <div className="h-full bg-red-400 rounded-full w-[75%]"></div>
                    </div>
                    <p className="text-xs text-amber-200 font-medium">She's 75% done with Chapter 1!</p>
                  </div>
                </div>
                {/* Background Decorations */}
                <i className="fa-solid fa-mug-hot absolute -bottom-10 -right-10 text-9xl text-white/5 rotate-12"></i>
              </section>
            </>
          )}

          {appState === 'ADVENTURE' && (
            <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
              <div className="text-center space-y-4">
                 <h2 className="text-4xl font-bold text-blue-900 italic">The Frostfang Peaks</h2>
                 <p className="text-blue-700">Choose your path up the mountain. Each trail has unique challenges.</p>
              </div>
              <div className="grid gap-6">
                {[
                  { name: 'The Icicle Caves', difficulty: 'Easy', theme: 'Arctic nature', icon: 'fa-snowflake' },
                  { name: 'Summit of Whispers', difficulty: 'Medium', theme: 'Legendary myths', icon: 'fa-wind' },
                  { name: 'Snow Troll Pass', difficulty: 'Hard', theme: 'Survival skills', icon: 'fa-skull-crossbones' }
                ].map((path) => (
                  <button 
                    key={path.name}
                    onClick={() => startQuiz(path.name)}
                    className="flex items-center justify-between p-8 bg-white border-2 border-blue-50 rounded-3xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all group"
                  >
                    <div className="flex items-center gap-6 text-left">
                      <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <i className={`fa-solid ${path.icon}`}></i>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-blue-900">{path.name}</h4>
                        <p className="text-blue-400 text-sm font-bold uppercase tracking-widest">{path.difficulty} Difficulty</p>
                      </div>
                    </div>
                    <i className="fa-solid fa-chevron-right text-blue-200 group-hover:translate-x-2 transition-transform"></i>
                  </button>
                ))}
              </div>
            </div>
          )}

          {appState === 'GENERATOR' && (
             <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
                <div className="bg-emerald-50 p-8 rounded-[2rem] border-2 border-emerald-100 space-y-6">
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-white text-xl">
                       <i className="fa-solid fa-pen-nib"></i>
                     </div>
                     <h2 className="text-2xl font-bold text-emerald-900">Quiz Creator Tool</h2>
                   </div>
                   <p className="text-emerald-800 leading-relaxed">
                     Enter a theme and let our AI-powered brain (mostly Robbie and a bit of John) generate a set of custom questions for the Willow Creek Quiz Book.
                   </p>
                   <div className="space-y-4">
                      <input 
                        type="text" 
                        placeholder="E.g., Space Explorers, Ancient Egypt, Giant Sloths..." 
                        className="w-full p-4 rounded-2xl border-2 border-emerald-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 outline-none transition-all"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') startQuiz((e.target as HTMLInputElement).value);
                        }}
                      />
                      <button 
                        onClick={() => {
                          const input = document.querySelector('input') as HTMLInputElement;
                          if (input.value) startQuiz(input.value);
                        }}
                        className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-emerald-700 transition-all"
                      >
                        Draft New Questions
                      </button>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="p-6 bg-white rounded-3xl border border-emerald-100 shadow-sm">
                      <h4 className="font-bold text-emerald-900 mb-2">Trend: Scary Questions</h4>
                      <p className="text-xs text-emerald-600">Christina is testing these on kids at the park right now!</p>
                   </div>
                   <div className="p-6 bg-white rounded-3xl border border-emerald-100 shadow-sm">
                      <h4 className="font-bold text-emerald-900 mb-2">Trend: Weird Food</h4>
                      <p className="text-xs text-emerald-600">John suggested a quiz about chocolate-covered broccoli.</p>
                   </div>
                </div>
             </div>
          )}

          {appState === 'STORY' && (
            <div className="max-w-2xl mx-auto animate-fade-in space-y-8">
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-3xl font-bold text-amber-950">Draft Manuscript</h2>
                 <span className="bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-xs font-bold">Chapter 1 / ??</span>
              </div>
              <article className="bg-white p-10 md:p-16 shadow-2xl rounded-sm border-t-[20px] border-amber-800 relative">
                <div className="absolute top-4 right-4 text-amber-100/50 italic text-4xl font-serif">§</div>
                <div className="prose prose-amber max-w-none">
                  {storyProgress.split('\n\n').map((para, i) => (
                    <p key={i} className="text-lg text-amber-900 leading-[1.8] mb-6 font-serif">
                      {para}
                    </p>
                  ))}
                </div>
                <div className="mt-12 pt-12 border-t border-amber-50 flex flex-col items-center gap-6">
                   <p className="text-amber-500 italic text-sm text-center font-bold uppercase tracking-widest">To be continued...</p>
                   <button 
                    onClick={() => setAppState('HOME')}
                    className="px-10 py-4 bg-amber-50 text-amber-800 rounded-full border border-amber-200 font-bold hover:bg-amber-100 transition-all flex items-center gap-2"
                   >
                     <i className="fa-solid fa-mug-hot"></i>
                     Return to Café
                   </button>
                </div>
              </article>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
};

export default App;

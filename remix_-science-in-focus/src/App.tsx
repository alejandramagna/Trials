import { useState, useRef, useEffect } from 'react';
import { slidesData } from './data';
import { playClickSound } from './utils/audio';
import ConfettiCanvas, { ConfettiRef } from './components/ConfettiCanvas';
import VocabPanel from './components/VocabPanel';
import QuizWorkspace from './components/QuizWorkspace';

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showTest, setShowTest] = useState(false);

  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const confettiRef = useRef<ConfettiRef | null>(null);
  const testWorkspaceRef = useRef<HTMLDivElement | null>(null);

  // Auto-reload audio if slide index changes
  useEffect(() => {
    setShowTranscript(false);
    setShowTest(false);
    if (audioPlayerRef.current) {
      audioPlayerRef.current.load();
    }
  }, [currentSlideIndex]);

  const handleNextSlide = () => {
    playClickSound();
    setCurrentSlideIndex(prev => (prev + 1) % slidesData.length);
  };

  const handlePrevSlide = () => {
    playClickSound();
    setCurrentSlideIndex(prev => (prev - 1 + slidesData.length) % slidesData.length);
  };

  const handleToggleTest = () => {
    playClickSound();
    setShowTest(prev => {
      const nextState = !prev;
      if (nextState) {
        // Scroll down to the test workspace once revealed
        setTimeout(() => {
          testWorkspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      }
      return nextState;
    });
  };

  const currentSlide = slidesData[currentSlideIndex];

  return (
    <div id="app-root" className="bg-white p-4 md:p-6 min-h-screen flex flex-col justify-between relative">
      {/* Crisp 4-Colored Outmost Top Border Strip */}
      <div className="fixed top-0 left-0 right-0 h-[6px] flex select-none z-50">
        <div className="flex-1 bg-[#B0CFE8]" />
        <div className="flex-1 bg-[#A80033]" />
        <div className="flex-1 bg-[#FAB800]" />
        <div className="flex-1 bg-[#14542B]" />
      </div>

      {/* Crisp 4-Colored Outmost Bottom Border Strip */}
      <div className="fixed bottom-0 left-0 right-0 h-[6px] flex select-none z-50">
        <div className="flex-1 bg-[#B0CFE8]" />
        <div className="flex-1 bg-[#A80033]" />
        <div className="flex-1 bg-[#FAB800]" />
        <div className="flex-1 bg-[#14542B]" />
      </div>

      {/* Solid Blue Outmost Left Border */}
      <div className="fixed top-0 bottom-0 left-0 w-[6px] bg-[#B0CFE8] select-none z-50" />

      {/* Solid Green Outmost Right Border */}
      <div className="fixed top-0 bottom-0 right-0 w-[6px] bg-[#14542B] select-none z-50" />

      {/* Confetti Overlay Particle Layer */}
      <ConfettiCanvas ref={confettiRef} />

      {/* Rounded Inner Content Frame */}
      <div className="bg-[#EFEFEF] rounded-2xl flex-1 flex flex-col overflow-hidden shadow-2xl my-2">
        {/* Header Block Section */}
        <header className="bg-gradient-to-b from-[#f4f4f4] via-[#fbfbfb] to-white border-b-2 border-[#D9D9D9] pb-6 pt-8 px-4 relative overflow-hidden z-10">
          <div className="w-full max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-[#14542B] tracking-tight leading-none select-none">
              Science In-Focus
            </h1>
            <p className="font-serif italic text-gray-500 text-sm md:text-base lg:text-lg mt-2 mb-4">
              Prof. Alejandra García Ziehe
            </p>

            {/* Branded Tactile Color Bar */}
            <div className="flex h-7 max-w-lg mx-auto rounded-full overflow-hidden border border-black/15 shadow-[0_4px_6px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] select-none">
              <div className="flex-1 bg-[#B0CFE8]" />
              <div className="flex-1 bg-[#A80033]" />
              <div className="flex-1 bg-[#FAB800]" />
              <div className="flex-1 bg-[#14542B]" />
            </div>
          </div>
        </header>

        {/* Main interactive presentations & worksheets area */}
        <main className="flex-1 bg-white px-4 py-8 md:px-8 relative overflow-hidden">
          {/* Scattered Rain Background Style - CSS handled in index.css */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_15%_15%,#4a5568_2px,transparent_2px),radial-gradient(circle_at_75%_45%,#4a5568_3px,transparent_3px)] bg-[size:300px_600px] pointer-events-none" />

          <div className="w-full max-w-3xl mx-auto text-center relative z-10">
            {/* Top Title/Focus Banner bubble */}
            <div className="text-sm md:text-base lg:text-lg font-black text-[#333333] text-center px-6 py-3.5 bg-[#FAB800] rounded-full border-2 border-[#B0CFE8] shadow-md max-w-xl mx-auto mb-8 uppercase select-none">
              Topic: {currentSlide.title}
            </div>

            {/* Centered Image Card host representing slide content illustration */}
            <div className="flex mb-6 justify-center items-center">
              <img
                src={currentSlide.image}
                alt={currentSlide.title}
                className="max-w-[85%] h-auto rounded-xl border-2 border-[#8CAED4] select-none pointer-events-none"
              />
            </div>

            {/* Centered customized native HTML5 audio control bar player */}
            <audio
              ref={audioPlayerRef}
              controls
              src={currentSlide.audio}
              className="block mx-auto mb-6 max-w-md w-full focus:outline-none"
            >
              Your browser does not support the audio element.
            </audio>

            {/* Collapsed slide script explanation panel */}
            <div className="mb-8">
              <button
                onClick={() => {
                  playClickSound();
                  setShowTranscript(prev => !prev);
                }}
                className={`py-3 px-8 text-sm md:text-base font-bold rounded-full border-2 cursor-pointer shadow-md transition-all duration-150 active:translate-y-[2px]
                  ${showTranscript
                    ? 'bg-gradient-to-b from-white to-gray-200 border-[#FAB800] text-gray-800'
                    : 'bg-[#FAB800] border-[#FAB800] text-[#333333] hover:opacity-90'
                  }
                `}
              >
                {showTranscript ? 'Hide Transcript' : 'Transcript'}
              </button>

              {showTranscript && (
                <div className="bg-[#FFFCE5] border-2 border-[#FAB800] rounded-xl p-5 md:p-6 text-left shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] mt-4 animate-fade-in">
                  <div
                    className="text-gray-800 text-sm md:text-base leading-relaxed text-justify space-y-4 font-normal"
                    dangerouslySetInnerHTML={{ __html: currentSlide.transcript }}
                  />
                </div>
              )}
            </div>

            {/* Bilingual Vocabulary panel selector grid (Nouns, Verbs, Adjectives) */}
            <VocabPanel />

            {/* Interactive check worksheets switch */}
            <div className="w-full max-w-xl mx-auto mt-6 mb-8">
              <button
                onClick={handleToggleTest}
                className={`w-full py-3.5 px-4 font-black text-center text-base md:text-lg rounded-full cursor-pointer uppercase select-none transition-all duration-150 border-2 active:translate-y-[3px]
                  ${showTest
                    ? 'bg-gradient-to-b from-[#3faa5d] via-[#1a6d38] to-[#114925] border-[#14542B] text-white shadow-[inset_0_2px_2px_rgba(255,255,255,0.4),0_3px_0_#0B3018,0_6px_12px_rgba(20,84,43,0.25)]'
                    : 'bg-gradient-to-b from-white via-[#f1f8f3] to-[#e2f0e6] border-[#14542B] text-[#14542B] shadow-[inset_0_2px_2px_rgba(255,255,255,0.8),0_3px_0_#14542B,0_5px_8px_rgba(0,0,0,0.1)]'
                  }
                `}
              >
                {showTest ? 'Close Comprehension Test' : 'Take the Test'}
              </button>
            </div>

            {/* Dynamic test worksheets drawer container panel */}
            <div ref={testWorkspaceRef}>
              {showTest && (
                <QuizWorkspace
                  currentSlideIndex={currentSlideIndex}
                  onCorrectAnswer={() => confettiRef.current?.addConfetti()}
                />
              )}
            </div>

            {/* Previous and Next Navigation Footer Row controls block */}
            <div className="flex justify-between items-center gap-4 py-8 max-w-xl mx-auto">
              <button
                onClick={handlePrevSlide}
                className="flex-1 py-3 px-6 text-sm md:text-base font-bold text-[#333333] bg-[#B0CFE8] border-2 border-[#FAB800] rounded-full cursor-pointer hover:opacity-95 shadow-md active:translate-y-[2px]"
              >
                Previous Slide
              </button>
              <span className="text-xs md:text-sm font-black text-gray-400 uppercase tracking-widest select-none bg-gray-100 rounded-full py-1.5 px-4">
                Slide {currentSlideIndex + 1} / {slidesData.length}
              </span>
              <button
                onClick={handleNextSlide}
                className="flex-1 py-3 px-6 text-sm md:text-base font-bold text-[#333333] bg-[#B0CFE8] border-2 border-[#FAB800] rounded-full cursor-pointer hover:opacity-95 shadow-md active:translate-y-[2px]"
              >
                Next Slide
              </button>
            </div>
          </div>
        </main>

        {/* Footer block Section */}
        <footer className="bg-gradient-to-b from-white via-[#fbfbfb] to-[#f4f4f4] border-t-2 border-[#D9D9D9] py-8 px-4 text-center z-10 relative overflow-hidden">
          <div className="w-full max-w-3xl mx-auto">
            {/* Visual bottom bar stripes */}
            <div className="flex h-5 max-w-lg mx-auto rounded-full overflow-hidden border border-black/15 shadow-[0_4px_6px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] select-none mb-6">
              <div className="flex-1 bg-[#B0CFE8]" />
              <div className="flex-1 bg-[#A80033]" />
              <div className="flex-1 bg-[#FAB800]" />
              <div className="flex-1 bg-[#14542B]" />
            </div>

            <h2 className="text-2xl font-black text-[#14542B] tracking-tight leading-none">
              Science In-Focus
            </h2>
            <p className="font-serif italic text-gray-500 text-xs md:text-sm mt-1 mb-4">
              Prof. Alejandra García Ziehe
            </p>

            <span className="inline-block font-black tracking-tighter text-[#14542B] text-3xl md:text-5xl animate-pulse select-none">
              Keep Going!
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import { quizzesData, slidesData } from '../data';
import { playSuccessSound, playErrorSound, playClickSound } from '../utils/audio';

interface QuizWorkspaceProps {
  currentSlideIndex: number;
  onCorrectAnswer: () => void;
}

export default function QuizWorkspace({ currentSlideIndex, onCorrectAnswer }: QuizWorkspaceProps) {
  const [answeredQuestions, setAnsweredQuestions] = useState<Record<number, string>>({});
  const [revealedExplanations, setRevealedExplanations] = useState<Record<number, boolean>>({});
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);

  // Reset quiz state when active topic changes
  useEffect(() => {
    setAnsweredQuestions({});
    setRevealedExplanations({});
    setCorrectCount(0);
    setIncorrectCount(0);
  }, [currentSlideIndex]);

  const quizList = quizzesData[currentSlideIndex] || [];

  if (quizList.length === 0) {
    return (
      <div className="mt-8 animate-fade-in text-center">
        <div className="bg-[#A80033] text-white font-bold py-3 px-6 rounded-full max-w-xl mx-auto border-2 border-[#FAB800]">
          <strong>Quiz Section Under Construction</strong>
        </div>
        <div className="bg-[#F5E0E5] border border-gray-200 border-l-[8px] border-[#A80033] rounded-2xl p-8 max-w-xl mx-auto mt-6 shadow-md">
          <p className="font-bold text-gray-800">
            Comprehension test for &quot;{slidesData[currentSlideIndex].title}&quot; is currently being prepared.
          </p>
          <p className="text-gray-500 mt-2 text-sm">
            Please return to Slide 1 (Scientific Method), Slide 2 (Journals), Slide 3 (Abstract), or Slide 4 (Scientific Paper) to try the full 20-30 question interactive tests!
          </p>
        </div>
      </div>
    );
  }

  const handleOptionClick = (questionIndex: number, option: string, correctAnswer: string) => {
    if (answeredQuestions[questionIndex] !== undefined) return; // Prevent clicking again

    const isCorrect = option === correctAnswer;
    setAnsweredQuestions(prev => ({ ...prev, [questionIndex]: option }));

    if (isCorrect) {
      setCorrectCount(c => c + 1);
      playSuccessSound();
      onCorrectAnswer();
    } else {
      setIncorrectCount(ic => ic + 1);
      playErrorSound();
    }
  };

  const toggleExplanation = (questionIndex: number) => {
    playClickSound();
    setRevealedExplanations(prev => ({
      ...prev,
      [questionIndex]: !prev[questionIndex]
    }));
  };

  const totalQuestions = quizList.length;
  const answeredCount = Object.keys(answeredQuestions).length;
  const isFinished = answeredCount === totalQuestions;

  // Let's render questions grouped by section so that it is structured like a beautiful page
  let currentGroupSection = "";

  return (
    <div className="mt-8 text-left animate-fade-in">
      {/* Title Header */}
      <div className="bg-[#A80033] text-white font-black py-4 px-6 rounded-full text-center max-w-2xl mx-auto mb-8 border-2 border-[#FAB800] uppercase tracking-wide shadow-md">
        <strong>Test {currentSlideIndex + 1}: {slidesData[currentSlideIndex].title}</strong>
      </div>

      <div className="max-w-2xl mx-auto space-y-8">
        {quizList.map((exercise, index) => {
          const isSectionChanged = exercise.section !== currentGroupSection;
          if (isSectionChanged) {
            currentGroupSection = exercise.section;
          }

          const chosenOption = answeredQuestions[index];
          const isAnswered = chosenOption !== undefined;
          const isCorrect = chosenOption === exercise.correct;

          return (
            <div key={index} className="space-y-4">
              {/* Optional Section Pill */}
              {isSectionChanged && (
                <div className="text-center my-6">
                  <span className="inline-block py-2 px-6 bg-[#FAB800] text-gray-900 text-sm font-black rounded-full border-2 border-[#82ACCF] shadow-[0_4px_8px_rgba(0,0,0,0.15)] uppercase">
                    {exercise.section}
                  </span>
                </div>
              )}

              {/* Individual Question Card Block */}
              <div
                className={`p-6 rounded-2xl border transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg
                  ${isAnswered
                    ? isCorrect
                      ? 'bg-[#E4EFE7] border-[#14542B] border-l-[18px] border-l-[#14542B]'
                      : 'bg-[#F5E0E5] border-[#A80033] border-l-[18px] border-l-[#A80033]'
                    : 'bg-[#B0CFE8] border-gray-300 border-l-[8px] border-l-[#FAB800] shadow-[0_4px_6px_rgba(0,0,0,0.05)]'
                  }
                `}
              >
                {/* Question bubble number */}
                <div className="flex items-center justify-center w-11 h-11 mx-auto mb-4 bg-[#FAB800] text-[#333333] text-lg font-black rounded-full border-2 border-[#82ACCF] shadow-[0_4px_8px_rgba(0,0,0,0.15)]">
                  {index + 1}
                </div>

                {/* Question Statement */}
                <h4 className="text-black text-center font-bold text-base md:text-lg mb-6 leading-relaxed">
                  {exercise.question}
                </h4>

                {/* Options Layout */}
                <div className="flex flex-col gap-3 max-w-lg mx-auto">
                  {exercise.options.map((opt) => {
                    const isCurrentSelection = chosenOption === opt;
                    const optIsCorrect = opt === exercise.correct;

                    let btnClass = "bg-gradient-to-b from-white via-[#f6f6f6] to-[#e0e0e0] border-[#FAB800] text-gray-700 hover:text-black shadow-[inset_0_2px_2px_rgba(255,255,255,0.8),0_3px_0_#D9A000,0_5px_8px_rgba(0,0,0,0.1)]";

                    if (isAnswered) {
                      if (isCurrentSelection) {
                        btnClass = isCorrect
                          ? "bg-gradient-to-b from-[#3faa5d] via-[#1a6d38] to-[#114925] border-[#14542B] text-white shadow-[inset_0_2px_2px_rgba(255,255,255,0.4),0_3px_0_#0B3018,0_6px_12px_rgba(20,84,43,0.25)]"
                          : "bg-gradient-to-b from-[#eb3b6c] via-[#b81041] to-[#820025] border-[#A80033] text-white shadow-[inset_0_2px_2px_rgba(255,255,255,0.4),0_3px_0_#7A0025,0_6px_12px_rgba(168,0,51,0.25)]";
                      } else {
                        // All other non-selected items get disabled visual fade styling
                        btnClass = "opacity-50 border-gray-300 text-gray-400 cursor-not-allowed pointer-events-none";
                      }
                    }

                    return (
                      <button
                        key={opt}
                        disabled={isAnswered}
                        onClick={() => handleOptionClick(index, opt, exercise.correct)}
                        className={`text-center font-bold px-4 py-3 rounded-full text-sm md:text-base border transition-all duration-150 active:translate-y-[2px]
                          ${btnClass}
                        `}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {/* Running score indicator pill (Only elements that have been answered get status updates) */}
                {isAnswered && (
                  <div className="flex justify-center mt-6">
                    <div className="inline-flex items-center gap-3 py-1.5 px-4 bg-[#FFFCE5] border-2 border-[#FAB800] rounded-full text-xs font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_3px_6px_rgba(0,0,0,0.1)]">
                      <span>Status:</span>
                      <span className={isCorrect ? "text-[#14542B] font-extrabold" : "text-[#A80033] font-extrabold"}>
                        {isCorrect ? '✓ Right' : '✗ Wrong'}
                      </span>
                    </div>
                  </div>
                )}

                {/* Explanatory "Why?" button & section */}
                {isAnswered && (
                  <div className="text-center mt-4">
                    <button
                      onClick={() => toggleExplanation(index)}
                      className={`px-5 py-2 text-xs md:text-sm font-bold rounded-full filter hover:brightness-105 active:translate-y-[2px] shadow-sm transition-all border-2 cursor-pointer
                        ${isCorrect
                          ? 'text-[#14542B] border-[#14542B] bg-gradient-to-b from-white to-[#E4EFE7]'
                          : 'text-[#A80033] border-[#A80033] bg-gradient-to-b from-white to-[#F5E0E5]'
                        }
                      `}
                    >
                      {revealedExplanations[index] ? 'Hide Explanation' : 'Why?'}
                    </button>

                    {revealedExplanations[index] && (
                      <div
                        className={`mt-4 p-4 text-sm rounded-xl text-left border-2 border-dashed transition-all duration-300 animate-fade-in
                          ${isCorrect
                            ? 'bg-white border-[#14542B] text-gray-800'
                            : 'bg-white border-[#A80033] text-gray-800'
                          }
                        `}
                      >
                        <strong className="block mb-1 text-[11px] uppercase tracking-wider text-gray-500 font-extrabold">
                          Rationale
                        </strong>
                        {exercise.explanation}
                      </div>
                    )}
                  </div>
                )}

                {/* Running score counter footer */}
                <div className="mt-6 pt-4 border-t border-black/10 flex justify-center text-xs font-bold text-gray-500">
                  <div className="flex items-center gap-2">
                    <span className="bg-white/80 border border-black/5 px-2.5 py-1 rounded-full text-gray-700">
                      Answered: <span className="font-extrabold text-gray-900">{answeredCount}</span>
                    </span>
                    <span className="bg-[#E4EFE7] border border-[#14542B]/20 text-[#14542B] px-2.5 py-1 rounded-full">
                      ✓ Right: <span className="font-extrabold">{correctCount}</span>
                    </span>
                    <span className="bg-[#F5E0E5] border border-[#A80033]/20 text-[#A80033] px-2.5 py-1 rounded-full">
                      ✗ Wrong: <span className="font-extrabold">{incorrectCount}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Aesthetic striped separator colored line divider between items */}
              {index < totalQuestions - 1 && (
                <div className="flex h-3 my-10 max-w-xl mx-auto rounded-full overflow-hidden shadow-[inset_0_1px_0_rgba(0,0,0,0.15)] border border-gray-400/25">
                  <div className="flex-1 bg-[#B0CFE8]" />
                  <div className="flex-1 bg-[#A80033]" />
                  <div className="flex-1 bg-[#FAB800]" />
                  <div className="flex-1 bg-[#14542B]" />
                </div>
              )}
            </div>
          );
        })}

        {/* Live Scorecard Bottom Panel */}
        <div className="bg-[#FFFCE5] border-3 border-[#FAB800] rounded-2xl p-6 md:p-8 text-center shadow-lg my-12">
          <h3 className="text-2xl font-black text-[#14542B] mb-2">Live Test Progress</h3>
          <p className="text-sm md:text-base text-gray-700 italic">
            {isFinished
              ? `Congratulations! You completed all ${totalQuestions} questions.`
              : `Progress: ${answeredCount} of ${totalQuestions} questions answered.`}
          </p>

          <div className="flex justify-center gap-6 md:gap-10 mt-6">
            <div className="bg-white rounded-xl py-3 px-6 shadow-sm border border-gray-200 min-w-[110px]">
              <div className="text-3xl md:text-4xl font-black text-[#14542B]">
                {correctCount}
              </div>
              <div className="text-[10px] md:text-xs font-bold text-gray-600 uppercase tracking-widest mt-1">
                Right
              </div>
            </div>

            <div className="bg-white rounded-xl py-3 px-6 shadow-sm border border-gray-200 min-w-[110px]">
              <div className="text-3xl md:text-4xl font-black text-[#A80033]">
                {incorrectCount}
              </div>
              <div className="text-[10px] md:text-xs font-bold text-gray-600 uppercase tracking-widest mt-1">
                Wrong
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

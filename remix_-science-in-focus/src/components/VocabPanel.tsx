import { useState } from 'react';
import { nounsList, verbsList, adjectivesList } from '../data';
import { playNeutralSound, playClickSound } from '../utils/audio';

interface TagProps {
  en: string;
  es: string;
  key?: string;
}

function TranslatingTag({ en, es }: TagProps) {
  const [showSpanish, setShowSpanish] = useState(false);

  const handleClick = () => {
    playNeutralSound();
    setShowSpanish(prev => !prev);
  };

  return (
    <span
      onClick={handleClick}
      className={`inline-block cursor-pointer px-3 py-1 m-1 text-sm font-bold rounded-full select-none transition-all duration-150 border
        ${showSpanish 
          ? 'bg-gradient-to-b from-[#eb3b6c] via-[#b81041] to-[#820025] text-white border-red-700 shadow-[inset_0_2px_2px_rgba(255,255,255,0.4),0_2px_0_#7A0025,0_4px_8px_rgba(168,0,51,0.25)]' 
          : 'bg-gradient-to-b from-white via-[#f1f8f3] to-[#e2f0e6] text-[#14542B] border-[#14542B] shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_1px_2px_rgba(20,84,43,0.08)]'
        }
      `}
    >
      {showSpanish ? es : en}
    </span>
  );
}

export default function VocabPanel() {
  const [activeCategory, setActiveCategory] = useState<'nouns' | 'verbs' | 'adjectives' | null>(null);

  const handleCategoryClick = (category: 'nouns' | 'verbs' | 'adjectives') => {
    playClickSound();
    if (activeCategory === category) {
      setActiveCategory(null);
    } else {
      setActiveCategory(category);
    }
  };

  const getActiveList = () => {
    switch (activeCategory) {
      case 'nouns':
        return nounsList;
      case 'verbs':
        return verbsList;
      case 'adjectives':
        return adjectivesList;
      default:
        return [];
    }
  };

  const getCategoryTitle = () => {
    switch (activeCategory) {
      case 'nouns':
        return 'Nouns';
      case 'verbs':
        return 'Verbs';
      case 'adjectives':
        return 'Adjectives';
      default:
        return '';
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto my-6">
      {/* Category Selection Grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {(['nouns', 'verbs', 'adjectives'] as const).map(cat => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`py-3 px-4 text-sm md:text-base font-bold rounded-full cursor-pointer text-center select-none capitalize transition-all duration-150 border-2
                active:translate-y-[3px] active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.1),0_0_0_#D9A000,0_2px_4px_rgba(0,0,0,0.1)]
                ${isActive
                  ? 'bg-gradient-to-b from-[#3faa5d] via-[#1a6d38] to-[#114925] border-[#14542B] text-white shadow-[inset_0_2px_2px_rgba(255,255,255,0.4),0_3px_0_#0B3018,0_6px_12px_rgba(20,84,43,0.25)]'
                  : 'bg-gradient-to-b from-white via-[#f6f6f6] to-[#e0e0e0] border-[#FAB800] text-gray-700 hover:text-black shadow-[inset_0_2px_2px_rgba(255,255,255,0.8),0_3px_0_#D9A000,0_5px_8px_rgba(0,0,0,0.1)]'
                }
              `}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Vocabulary Expansion Area */}
      {activeCategory && (
        <div className="bg-[#FFFCE5] border-2 border-[#FAB800] rounded-xl p-5 md:p-6 text-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] animate-fade-in">
          <div className="font-black text-lg text-[#14542B] bg-gradient-to-b from-white via-[#f1f8f3] to-[#e2f0e6] border-2 border-[#14542B] rounded-full py-2 px-4 mb-4 inline-block shadow-[inset_0_2px_2px_rgba(255,255,255,0.8),0_2px_4px_rgba(20,84,43,0.12)]">
            {getCategoryTitle()} Vocabulary
          </div>
          <p className="text-xs text-gray-500 mb-3 italic">
            Click any word below to dynamically translate it to Spanish!
          </p>
          <div className="flex flex-wrap justify-center gap-1">
            {getActiveList().map(item => (
              <TranslatingTag key={item.en} en={item.en} es={item.es} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export function ScrollArrows() {
  const [showUp, setShowUp] = useState(false);
  const [showDown, setShowDown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight;
      setShowUp(scrollTop > 300);
      setShowDown(scrollTop + clientHeight < scrollHeight - 300);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const goBottom = () =>
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });

  return (
    <div className="fixed right-4 bottom-24 z-30 flex flex-col gap-2">
      {showUp && (
        <button
          onClick={goTop}
          aria-label="Remonter en haut de page"
          className="flex items-center justify-center w-11 h-11 bg-white border border-slate-200 text-navy-800 rounded-full shadow-lg hover:bg-action-600 hover:text-white hover:border-action-600 transition-all"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
      {showDown && (
        <button
          onClick={goBottom}
          aria-label="Descendre en bas de page"
          className="flex items-center justify-center w-11 h-11 bg-white border border-slate-200 text-navy-800 rounded-full shadow-lg hover:bg-action-600 hover:text-white hover:border-action-600 transition-all"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

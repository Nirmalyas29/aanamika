import React, { useEffect, useState } from 'react';
import { LuArrowUp as ArrowUp } from 'react-icons/lu';

/** Round button that appears after scrolling down and jumps back to the top. Sits bottom-left, clear of the chat buttons. */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      className="btn-flat fixed bottom-3 left-3 sm:bottom-5 sm:left-5 z-40 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md text-slate-700 hover:text-blue-600 hover:border-blue-300 flex items-center justify-center"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

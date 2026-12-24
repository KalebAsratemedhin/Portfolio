'use client';
import { useEffect, useState } from 'react';
import { HiArrowUp } from 'react-icons/hi';

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a
      href="#home"
      aria-label="Back to top"
      className={`icon-square fixed bottom-6 right-6 z-40 bg-bgPrimary transition-all duration-300 ${
        show ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <HiArrowUp size={16} />
    </a>
  );
}

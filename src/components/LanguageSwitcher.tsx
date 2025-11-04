import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();
  const [isAnimating, setIsAnimating] = useState(false);

  const handleLanguageSwitch = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setLanguage(language === 'es' ? 'en' : 'es');
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="fixed top-4 right-6 z-50 flex items-center gap-2">
      <button
        onClick={handleLanguageSwitch}
        className="group flex items-center gap-3 bg-card/80 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 shadow-glow hover:shadow-xl transition-all duration-300 hover:scale-105"
        aria-label="Switch language"
      >
        {/* Spanish Flag */}
        <div className={`w-8 h-8 rounded-full overflow-hidden border-2 transition-all duration-300 ${
          language === 'es' ? 'border-primary scale-110' : 'border-transparent scale-90 opacity-60'
        }`}>
          <svg viewBox="0 0 750 500" className="w-full h-full">
            <rect width="750" height="500" fill="#c60b1e"/>
            <rect y="125" width="750" height="250" fill="#ffc400"/>
          </svg>
        </div>

        {/* Arrow */}
        <div className={`transition-all duration-300 ${isAnimating ? 'rotate-180' : ''}`}>
          <svg
            className="w-5 h-5 text-primary"
            fill="none"
            strokeWidth="2"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </div>

        {/* US Flag */}
        <div className={`w-8 h-8 rounded-full overflow-hidden border-2 transition-all duration-300 ${
          language === 'en' ? 'border-primary scale-110' : 'border-transparent scale-90 opacity-60'
        }`}>
          <svg viewBox="0 0 7410 3900" className="w-full h-full">
            <rect width="7410" height="3900" fill="#b22234"/>
            <path d="M0,450H7410m0,600H0m0,600H7410m0,600H0m0,600H7410m0,600H0" stroke="#fff" strokeWidth="300"/>
            <rect width="2964" height="2100" fill="#3c3b6e"/>
            <g fill="#fff">
              <g id="s18">
                <g id="s9">
                  <g id="s5">
                    <g id="s4">
                      <path id="s" d="M247,90 317.534230,307.082039 132.873218,172.917961H361.126782L176.465770,307.082039z"/>
                      <use xlinkHref="#s" y="420"/>
                      <use xlinkHref="#s" y="840"/>
                      <use xlinkHref="#s" y="1260"/>
                    </g>
                    <use xlinkHref="#s" y="1680"/>
                  </g>
                  <use xlinkHref="#s4" x="247" y="210"/>
                </g>
                <use xlinkHref="#s9" x="494"/>
              </g>
              <use xlinkHref="#s18" x="988"/>
              <use xlinkHref="#s9" x="1976"/>
              <use xlinkHref="#s5" x="2470"/>
            </g>
          </svg>
        </div>
      </button>
    </div>
  );
};

export default LanguageSwitcher;

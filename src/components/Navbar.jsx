import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage, languages } from '../context/LanguageContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentLang = languages.find(l => l.code === language);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <div className="logo">
          <span className="logo-text">Ecole <span>Ennahda</span></span>
        </div>
        
        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={() => setIsMenuOpen(false)}>{t('nav.home')}</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>{t('nav.about')}</a>
          <a href="#news" onClick={() => setIsMenuOpen(false)}>{t('nav.news')}</a>
          <a href="#calendar" onClick={() => setIsMenuOpen(false)}>{t('nav.calendar')}</a>
          <a href="#timetables" onClick={() => setIsMenuOpen(false)}>{t('nav.timetables')}</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>{t('nav.contact')}</a>
        </div>

        <div className="nav-actions">
          <div className="lang-switcher">
            <button className="lang-btn" onClick={() => setIsLangOpen(!isLangOpen)}>
              <Globe size={18} />
              <span>{currentLang?.flag}</span>
            </button>
            {isLangOpen && (
              <div className="lang-dropdown">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    className={`lang-option ${language === lang.code ? 'active' : ''}`}
                    onClick={() => { setLanguage(lang.code); setIsLangOpen(false); }}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

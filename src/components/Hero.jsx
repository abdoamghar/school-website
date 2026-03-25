import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h1 className="hero-title">{t('hero.title')} <span>{t('hero.school')}</span></h1>
        <p className="hero-subtitle">{t('hero.subtitle')}</p>
        <div className="hero-btns">
          <a href="#contact" className="btn btn-primary">{t('hero.enroll')}</a>
          <a href="#about" className="btn" style={{ marginLeft: '1rem', border: '2px solid white', color: 'white' }}>{t('hero.learnMore')}</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

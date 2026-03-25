import React from 'react';
import { Heart, Globe, MessageCircle, Camera, Share2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="logo-text">Ecole <span>Ennahda</span></h2>
            <p>{t('footer.desc')}</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><Globe size={20} /></a>
              <a href="#" aria-label="Instagram"><Camera size={20} /></a>
              <a href="#" aria-label="Twitter"><Share2 size={20} /></a>
              <a href="#" aria-label="Linkedin"><MessageCircle size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>{t('footer.quickLinks')}</h4>
            <ul>
              <li><a href="#home">{t('nav.home')}</a></li>
              <li><a href="#about">{t('nav.about')}</a></li>
              <li><a href="#news">{t('nav.news')}</a></li>
              <li><a href="#calendar">{t('nav.calendar')}</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>{t('footer.support')}</h4>
            <ul>
              <li><a href="#timetables">{t('nav.timetables')}</a></li>
              <li><a href="#">{t('footer.parentPortal')}</a></li>
              <li><a href="#">{t('footer.studentResources')}</a></li>
              <li><a href="#contact">{t('nav.contact')}</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4>{t('footer.newsletter')}</h4>
            <p>{t('footer.newsletterDesc')}</p>
            <div className="newsletter-form">
              <input type="email" placeholder={t('footer.emailPlaceholder')} />
              <button className="btn btn-primary">{t('footer.join')}</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ecole Ennahda El Hassania. {t('footer.rights')}</p>
          <p>{t('footer.madeWith')} <Heart size={14} color="red" /> {t('footer.forStudents')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

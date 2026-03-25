import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">{t('contactSection.title')} <span>{t('contactSection.highlight')}</span></h2>
        
        <div className="contact-grid">
          <div className="contact-info">
            <h3>{t('contactSection.infoTitle')}</h3>
            <p>{t('contactSection.infoDesc')}</p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><MapPin size={24} /></div>
                <div>
                  <h4>{t('contactSection.location')}</h4>
                  <p>{t('contactSection.locationText')}</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Phone size={24} /></div>
                <div>
                  <h4>{t('contactSection.phone')}</h4>
                  <p>+212 523 321 456</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Mail size={24} /></div>
                <div>
                  <h4>{t('contactSection.email')}</h4>
                  <p>contact@ennahda-hassania.edu</p>
                </div>
              </div>
            </div>

            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3320.123456789!2d-7.39!3d33.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDQwJzQ4LjAiTiA3wrAyMycyNC4wIlc!5e0!3m2!1sen!2sma!4v1634567890123!5m2!1sen!2sma" 
                width="100%" 
                height="300" 
                style={{ border: 0, borderRadius: '15px' }} 
                allowFullScreen="" 
                loading="lazy"
                title="Google Maps Location"
              ></iframe>
            </div>
          </div>

          <div className="contact-form glass-card">
            <h3>{t('contactSection.formTitle')}</h3>
            <form>
              <div className="form-group">
                <label>{t('contactSection.fullName')}</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>{t('contactSection.emailLabel')}</label>
                <input type="email" placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label>{t('contactSection.subject')}</label>
                <select>
                  <option>{t('contactSection.subjects.enrollment')}</option>
                  <option>{t('contactSection.subjects.general')}</option>
                  <option>{t('contactSection.subjects.support')}</option>
                </select>
              </div>
              <div className="form-group">
                <label>{t('contactSection.message')}</label>
                <textarea rows="5" placeholder={t('contactSection.messagePlaceholder')}></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                <Send size={18} style={{ marginRight: '0.5rem' }} /> {t('contactSection.send')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

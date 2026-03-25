import React from 'react';
import { Monitor, Users, Award, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Features = () => {
  const { t } = useLanguage();

  const features = [
    { icon: <Monitor size={40} />, title: t('features.classrooms.title'), description: t('features.classrooms.desc') },
    { icon: <Users size={40} />, title: t('features.teachers.title'), description: t('features.teachers.desc') },
    { icon: <Award size={40} />, title: t('features.quality.title'), description: t('features.quality.desc') },
    { icon: <BookOpen size={40} />, title: t('features.curriculum.title'), description: t('features.curriculum.desc') }
  ];

  return (
    <section id="about" className="features">
      <div className="container">
        <h2 className="section-title">{t('features.title')} <span>{t('features.school')}</span></h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="glass-card feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

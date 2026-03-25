import React from 'react';
import { Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Timetables = ({ schedules = [] }) => {
  const { t } = useLanguage();

  const levels = [
    { name: "Primary School", label: t('timetableSection.primary'), icon: "🎨" },
    { name: "Middle School", label: t('timetableSection.middle'), icon: "🔬" },
    { name: "High School", label: t('timetableSection.high'), icon: "🎓" }
  ];

  return (
    <section id="timetables" className="timetables">
      <div className="container">
        <h2 className="section-title">{t('timetableSection.title')} <span>{t('timetableSection.highlight')}</span></h2>
        <p className="section-subtitle-center">{t('timetableSection.subtitle')}</p>

        <div className="levels-grid">
          {levels.map((level, i) => {
            const gradeSchedules = schedules.filter(s => s.level === level.name);
            return (
              <div key={i} className="level-card glass-card">
                <div className="level-icon">{level.icon}</div>
                <h3>{level.label}</h3>

                <div className="grade-download-list" style={{ marginTop: '1.5rem', width: '100%' }}>
                  {gradeSchedules.length > 0 ? (
                    gradeSchedules.map(grade => (
                      <div key={grade._id} className="grade-download-item" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.8rem',
                        background: 'rgba(0,0,0,0.03)',
                        borderRadius: '8px',
                        marginBottom: '0.5rem',
                        transition: 'all 0.3s ease'
                      }}>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{grade.grade}</span>
                        {grade.fileName ? (
                          <span
                            className="download-link"
                            style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', cursor: 'pointer', transition: 'transform 0.3s ease' }}
                          >
                            <Download size={18} />
                          </span>
                        ) : (
                          <span style={{ fontSize: '0.75rem', color: '#999' }}>{t('timetableSection.noFile')}</span>
                        )}
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>{t('timetableSection.noSchedules')}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Timetables;

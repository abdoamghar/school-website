import React, { useState } from 'react';
import { Calendar as CalendarIcon, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const News = ({ announcements = [] }) => {
  const { t } = useLanguage();
  const [page, setPage] = useState(0);
  const latestNews = announcements.slice(0, 8);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(latestNews.length / itemsPerPage);
  const displayedNews = latestNews.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  const fallbackImages = ['/assets/classroom_tech.png', '/assets/school_library.png', '/assets/school_students.png'];

  return (
    <section id="news" className="news">
      <div className="container">
        <div className="news-header">
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 0 }}>{t('newsSection.title')} <span>{t('newsSection.highlight')}</span></h2>
          <div className="news-controls">
            <button className="slider-btn" onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}>
              <ChevronLeft size={20} />
            </button>
            <button className="slider-btn" onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="news-grid">
          {displayedNews.map((news, i) => (
            <div key={news._id || i} className="news-card">
              <div className="news-image">
                <img src={news.image || fallbackImages[i % 3]} alt={news.title} />
                <span className="news-tag">{news.tag}</span>
              </div>
              <div className="news-body">
                <div className="news-date"><CalendarIcon size={14} /> {news.date}</div>
                <h3>{news.title}</h3>
                <p>{news.description}</p>
                <a href="#" className="news-link">{t('newsSection.readMore')} <ArrowRight size={16} /></a>
              </div>
            </div>
          ))}
        </div>

        <div className="news-dots">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              className={`news-dot ${i === page ? 'active' : ''}`}
              onClick={() => setPage(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;

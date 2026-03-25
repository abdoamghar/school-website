import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const EVENT_COLORS = {
  EVENT: '#FF8200',
  HOLIDAY: '#00B894',
  ACADEMY: '#0984E3',
  EXAMS: '#D63031'
};

const SchoolCalendar = ({ events = [] }) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('ALL');
  const [page, setPage] = useState(0);
  const itemsPerPage = 4;

  const filteredEvents = filter === 'ALL' 
    ? events 
    : events.filter(e => e.category === filter);

  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
  const displayedEvents = filteredEvents.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  const handleFilter = (type) => {
    setFilter(type);
    setPage(0);
  };

  return (
    <section id="calendar" className="calendar-section">
      <div className="container">
        <h2 className="section-title">{t('calendarSection.title')} <span>{t('calendarSection.highlight')}</span></h2>
        
        <div className="calendar-container">
          <div className="calendar-sidebar">
            <div className="calendar-header-card glass-card">
              <CalendarIcon size={32} color="var(--primary)" />
              <h3>{t('calendarSection.upcoming')}</h3>
              <p>{t('calendarSection.subtitle')}</p>
            </div>

            <div className="event-filter">
              <button 
                className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
                onClick={() => handleFilter('ALL')}
                style={filter === 'ALL' ? { background: 'var(--secondary)', color: 'white' } : {}}
              >
                {t('calendarSection.all')}
              </button>
              {Object.entries(EVENT_COLORS).map(([type, color]) => (
                <button 
                  key={type}
                  className={`filter-btn ${filter === type ? 'active' : ''}`}
                  onClick={() => handleFilter(type)}
                  style={filter === type ? { background: color, color: 'white' } : { borderColor: color, color: color }}
                >
                  {type}
                </button>
              ))}
            </div>
            
            <div className="event-list">
              {displayedEvents.length > 0 ? (
                displayedEvents.map((event, i) => (
                  <div key={event._id || i} className="event-item">
                    <div className="event-date" style={{ backgroundColor: EVENT_COLORS[event.category] || EVENT_COLORS.EVENT }}>
                      {event.date}
                    </div>
                    <div className="event-info">
                      <h4>{event.title}</h4>
                      <span>{event.category}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: 'center', color: 'var(--text-light)', padding: '1rem' }}>No events found</p>
              )}
            </div>

            {totalPages > 1 && (
              <div className="event-slider-controls">
                <button 
                  className="slider-btn" 
                  onClick={() => setPage(p => Math.max(0, p - 1))}
                  disabled={page === 0}
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="page-info">{page + 1} / {totalPages}</span>
                <button 
                  className="slider-btn" 
                  onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                  disabled={page >= totalPages - 1}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="calendar-main glass-card">
            <div className="calendar-mock-grid">
              <div className="mock-grid-header">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
              <div className="mock-grid-days">
                {[...Array(31)].map((_, i) => {
                  const day = i + 1;
                  const isToday = day === 25; 
                  return (
                    <div key={i} className={`mock-day ${isToday ? 'has-event' : ''}`}>
                      {day}
                      {isToday && <div className="event-dot"></div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchoolCalendar;

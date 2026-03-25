import { useState, useEffect } from 'react';

const staticNews = [
  {
    _id: '1',
    title: 'Science & Technology Fair 2025',
    tag: 'Event',
    date: 'Mar 15, 2025',
    description: 'Students showcased innovative projects combining robotics, AI, and environmental science at our annual fair.',
    image: '/assets/classroom_tech.png'
  },
  {
    _id: '2',
    title: 'New Interactive Smart Boards Installed',
    tag: 'Academic',
    date: 'Mar 10, 2025',
    description: 'Every classroom now features state-of-the-art interactive smart boards, enhancing our digital-first learning approach.',
    image: '/assets/classroom_tech.png'
  },
  {
    _id: '3',
    title: 'Regional Math Olympiad Champions',
    tag: 'Achievement',
    date: 'Feb 28, 2025',
    description: 'Our students secured first place in the regional Math Olympiad, demonstrating exceptional problem-solving skills.',
    image: '/assets/school_students.png'
  },
  {
    _id: '4',
    title: 'New Library Wing Opens',
    tag: 'Campus',
    date: 'Feb 20, 2025',
    description: 'The expanded library features a digital media center, quiet study zones, and over 5,000 new book titles.',
    image: '/assets/school_library.png'
  },
  {
    _id: '5',
    title: 'Arabic Calligraphy Exhibition',
    tag: 'Culture',
    date: 'Feb 14, 2025',
    description: 'Students displayed stunning Arabic calligraphy artwork celebrating Morocco\'s rich cultural heritage.',
    image: '/assets/school_students.png'
  },
  {
    _id: '6',
    title: 'Parent-Teacher Conference Success',
    tag: 'Community',
    date: 'Feb 5, 2025',
    description: 'Over 95% of families attended our spring conference, strengthening the school-home partnership.',
    image: '/assets/school_building.jpg'
  },
  {
    _id: '7',
    title: 'Green Campus Initiative Launched',
    tag: 'Sustainability',
    date: 'Jan 28, 2025',
    description: 'Our eco-committee launched solar panels and a recycling program, making our campus greener than ever.',
    image: '/assets/school_building.jpg'
  },
  {
    _id: '8',
    title: 'Football Tournament Winners',
    tag: 'Sports',
    date: 'Jan 15, 2025',
    description: 'Congratulations to our U-14 football team for winning the Mohammedia inter-school championship!',
    image: '/assets/school_students.png'
  }
];

const staticEvents = [
  { _id: '1', title: 'Spring Semester Begins', date: 'Mar 1', category: 'ACADEMY', color: '#0984E3' },
  { _id: '2', title: 'Science Fair', date: 'Mar 15', category: 'EVENT', color: '#FF8200' },
  { _id: '3', title: 'Parent-Teacher Meeting', date: 'Mar 22', category: 'ACADEMY', color: '#0984E3' },
  { _id: '4', title: 'Ramadan Break Starts', date: 'Mar 28', category: 'HOLIDAY', color: '#00B894' },
  { _id: '5', title: 'Mid-Term Exams', date: 'Apr 7', category: 'EXAMS', color: '#D63031' },
  { _id: '6', title: 'Sports Day', date: 'Apr 18', category: 'EVENT', color: '#FF8200' },
  { _id: '7', title: 'Eid Al-Fitr Holiday', date: 'Apr 25', category: 'HOLIDAY', color: '#00B894' },
  { _id: '8', title: 'Final Exams Begin', date: 'May 12', category: 'EXAMS', color: '#D63031' },
  { _id: '9', title: 'Graduation Ceremony', date: 'May 30', category: 'EVENT', color: '#FF8200' },
  { _id: '10', title: 'Summer Break Starts', date: 'Jun 5', category: 'HOLIDAY', color: '#00B894' },
  { _id: '11', title: 'Art & Music Exhibition', date: 'Apr 12', category: 'EVENT', color: '#FF8200' },
  { _id: '12', title: 'Board Meeting', date: 'May 3', category: 'ACADEMY', color: '#0984E3' }
];

const staticTimetables = [
  { _id: '1', level: 'Primary School', grade: 'Grade 1', fileName: 'grade1_timetable.pdf' },
  { _id: '2', level: 'Primary School', grade: 'Grade 2', fileName: 'grade2_timetable.pdf' },
  { _id: '3', level: 'Primary School', grade: 'Grade 3', fileName: 'grade3_timetable.pdf' },
  { _id: '4', level: 'Primary School', grade: 'Grade 4', fileName: 'grade4_timetable.pdf' },
  { _id: '5', level: 'Primary School', grade: 'Grade 5', fileName: 'grade5_timetable.pdf' },
  { _id: '6', level: 'Primary School', grade: 'Grade 6', fileName: 'grade6_timetable.pdf' },
  { _id: '7', level: 'Middle School', grade: '1st Year', fileName: 'middle1_timetable.pdf' },
  { _id: '8', level: 'Middle School', grade: '2nd Year', fileName: 'middle2_timetable.pdf' },
  { _id: '9', level: 'Middle School', grade: '3rd Year', fileName: 'middle3_timetable.pdf' },
  { _id: '10', level: 'High School', grade: 'Common Core', fileName: 'bac_common_timetable.pdf' },
  { _id: '11', level: 'High School', grade: '1st Year Bac', fileName: 'bac1_timetable.pdf' },
  { _id: '12', level: 'High School', grade: '2nd Year Bac', fileName: 'bac2_timetable.pdf' }
];

export const useData = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  return {
    news: staticNews,
    events: staticEvents,
    timetables: staticTimetables,
    loading
  };
};

export const useScrollReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};

import { type ReactNode } from 'react';
import { Education, Experience, Award } from '../types';

interface TimelineProps {
  education: Education[];
  experience: Experience[];
  awards: Award[];
  isZh: boolean;
}

function Row({ date, tag, children }: { date: string; tag?: string; children: ReactNode }) {
  return (
    <div className="event">
      <div className="event-date">{date}{tag && <span>{tag}</span>}</div>
      <div>{children}</div>
    </div>
  );
}

export default function Timeline({ education, experience, awards, isZh }: TimelineProps) {
  return (
    <div className="timeline">
      <h3>{isZh ? '教育' : 'Education'}</h3>
      {education.map(edu => (
        <Row key={edu.id} date={edu.period}>
          <strong>{edu.institution}</strong>
          <p>{edu.degree}{edu.ranking ? ` · ${edu.ranking}` : ''}</p>
        </Row>
      ))}
      <h3>{isZh ? '经历' : 'Experience'}</h3>
      {experience.map(exp => (
        <Row key={exp.id} date={exp.period} tag={exp.id === 'csiro' ? (isZh ? '行业' : 'Industry') : (isZh ? '科研' : 'Research')}>
          <strong>{exp.institution}</strong>
          <p>{exp.role}</p>
        </Row>
      ))}
      <h3>{isZh ? '荣誉' : 'Honors'}</h3>
      {awards.map(award => (
        <Row key={award.id} date={award.year}>
          <strong>{award.title}</strong> · {award.issuer}
          {award.selectivity && <span className="selectivity">{award.selectivity}</span>}
        </Row>
      ))}
    </div>
  );
}

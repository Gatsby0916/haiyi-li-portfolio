import { ArrowUpRight } from 'lucide-react';
import { NewsItem, NewsType } from '../types';

interface NewsProps {
  items: NewsItem[];
  language: 'en' | 'zh';
}

const categories: Record<NewsType, { en: string; zh: string }> = {
  admission: { en: 'Admission', zh: '录取' },
  talk: { en: 'Talk', zh: '报告' },
  paper: { en: 'Paper', zh: '论文' },
  award: { en: 'Award', zh: '获奖' },
  research: { en: 'Research', zh: '科研' },
};

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function News({ items, language }: NewsProps) {
  return (
    <ol className="updates">
      {items.map(item => {
        const [year, month] = item.date.split('-');
        return (
          <li key={item.id}>
            <time dateTime={item.date}>
              {language === 'zh' ? `${year} 年 ${+month} 月` : months[+month - 1] + ' ' + year}
            </time>
            <span className={'category ' + item.type}>{categories[item.type][language]}</span>
            <div className={item.highlight ? 'highlight' : undefined}>
              {item.url ? <a href={item.url} target="_blank" rel="noreferrer">
                {item.title} <ArrowUpRight size={16} aria-hidden />
              </a> : item.title}
              {item.place && <span className="place">{item.place}</span>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

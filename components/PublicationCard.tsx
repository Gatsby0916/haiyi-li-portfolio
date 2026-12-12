import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Publication } from '../types';
import { personalInfo } from '../data';

export default function PublicationEntry({ pub, index }: {pub: Publication; index: number}) {
  const [expanded, setExpanded] = useState(false);
  const summaryId = 'summary-' + pub.id;
  const links = [
    ['Paper', pub.links?.doi],
    ['arXiv', pub.showArxiv && pub.links?.arxiv],
    ['Paper', pub.links?.pdf],
    ['Code', pub.links?.code],
  ] as const;
  return (
    <article id={'publication-' + pub.id} className="paper-entry" lang="en">
      <span className="number" aria-hidden="true">[{String(index + 1).padStart(2, '0')}]</span>
      <div>
        <h3>
          <button type="button" aria-expanded={expanded} aria-controls={summaryId} onClick={() => setExpanded(v => !v)}>
            {pub.title}
            <Plus size={20} aria-hidden="true" />
          </button>
        </h3>
        <p className="authors">
          {pub.authors.map((author, i) => (
            <span key={author}>
              {i > 0 && ', '}
              {author === personalInfo.name ? <strong>{author}</strong> : author}
            </span>
          ))}
        </p>
        <div className="venue">
          <span>{pub.venue}</span>
          {pub.status !== 'Accepted' && pub.status !== 'Published' && <span>{pub.status}</span>}
          <span>{pub.year}</span>
          {links.map(([label, url]) => url && (
            <a key={url} href={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={14} aria-hidden /></a>
          ))}
        </div>
        <div id={summaryId}>
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }} transition={{ duration: .24, ease: 'easeOut' }}
                className="overflow-hidden">
                <p className="summary">{pub.description}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}

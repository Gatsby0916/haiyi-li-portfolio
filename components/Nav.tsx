import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { HarvardShield } from './Icons';

interface NavProps {
  language: 'en' | 'zh';
  onToggleLanguage: () => void;
  navItems: { label: string; href: string }[];
}

export default function Nav({ language, onToggleLanguage, navItems }: NavProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#about');
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const zh = language === 'zh';

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section'));
    const progress = header.current?.querySelector<HTMLElement>('.progress-line');
    let frame = 0;
    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const fraction = max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0;
      if (progress) progress.style.transform = `scaleX(${fraction})`;
      const current = sections.filter(s => s.getBoundingClientRect().top < innerHeight * .31);
      const last = fraction >= .999 ? sections.at(-1) : current.at(-1);
      setActive('#' + (last?.id ?? 'about'));
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => { if (!header.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
    };
    const close = () => setOpen(false);
    const wide = matchMedia('(min-width: 761px)');
    wide.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', esc);
    return () => {
      wide.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <header ref={header} className="masthead">
      <div className="progress-line" aria-hidden="true" />
      <div className="wrap bar">
        <a className="crest" href="#about" aria-label={zh ? '首页' : 'Home'} onClick={() => setOpen(false)}>
          <HarvardShield className="h-8 w-auto" />
        </a>
        <button ref={menuButton} className="menu-toggle" onClick={() => setOpen(v => !v)}
          aria-expanded={open} aria-controls="site-nav" aria-label={zh ? '导航' : 'Navigation'}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="site-nav" className={open ? 'open' : ''}>
          {navItems.map(item => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}
              aria-current={item.href === active ? 'location' : undefined}>{item.label}</a>
          ))}
        </nav>
        <button className="locale" onClick={onToggleLanguage}
          aria-label={zh ? 'Switch to English' : '切换至中文'}>{zh ? 'EN' : 'ZH'}</button>
      </div>
    </header>
  );
}

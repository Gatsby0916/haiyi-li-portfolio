import { useState, useEffect } from 'react';
import Nav from './components/Nav';
import Hero, { ContactLinks } from './components/Hero';
import Section from './components/Section';
import PublicationEntry from './components/PublicationCard';
import Timeline from './components/Timeline';
import News from './components/News';
import { MotionConfig } from 'framer-motion';
import { personalInfo, publications, education, experience, awards, skills, news } from './data';
import { Education, Experience, Award, NewsItem } from './types';

// ─── Translations ────────────────────────────────────────────────────────────

const translations = {
  en: {
    heroPill: 'Academic Portfolio',
    heroTagline: ['Gap Year Traveling the World', 'Harvard Student'],
    nav: {
      about: 'About',
      news: 'News',
      research: 'Research',
      background: 'Background',
      skills: 'Skills',
    },
    sections: {
      news: 'NEWS',
      research: 'PUBLICATIONS',
      background: 'BACKGROUND',
      skills: 'SKILLS',
    },
  },
  zh: {
    heroPill: '学术主页',
    heroTagline: ['间隔年环球旅行中', '哈佛大学学生'],
    nav: {
      about: '关于我',
      news: '动态',
      research: '科研成果',
      background: '经历',
      skills: '技能',
    },
    sections: {
      news: '动态',
      research: '论文',
      background: '学习与工作',
      skills: '技能',
    },
  },
} as const;

type Language = keyof typeof translations;

// ─── ZH overrides ────────────────────────────────────────────────────────────

const aboutTextZh =
  '我将入读哈佛大学计算科学与工程（CSE）理学硕士项目。我的研究兴趣包括三维高斯渲染、应用数学和人机交互。';

const educationZh: Record<string, Partial<Education>> = {
  harvard: { institution: '哈佛大学', degree: '计算科学与工程硕士', period: '2027 年秋 →' },
  adelaide: { institution: '阿德莱德大学', degree: '数学科学荣誉学士学位', ranking: '年级排名第 1' },
  ocean: { institution: '中国海洋大学', degree: '数学与应用数学专业', ranking: '专业排名前 1%' },
};

const experienceZh: Record<string, Partial<Experience>> = {
  aiml: {
    role: '科研助理',
    institution: '阿德莱德大学澳大利亚机器学习研究院（AIML）',
    description: ['在 AIML 的计算机图形学与三维视觉研究环境中担任 RA，聚焦 3D Gaussian Splatting 与场景重建。'],
  },
  csiro: {
    role: '工业见习生',
    institution: '澳大利亚联邦科学与工业研究组织（CSIRO）',
    description: ['研究初始类别结构如何影响群体模型的疫情轨迹。'],
  },
  robinson: {
    role: '科研助理',
    institution: 'IMAGENDO 项目，罗宾逊研究院',
    description: ['面向妇科超声的 AI 流程：负责预处理/数据工具链与病灶检测原型。'],
  },
};

const awardsZh: Record<string, Partial<Award>> = {
  'national-scholarship': { title: '国家奖学金', issuer: '中华人民共和国教育部', selectivity: '获奖率 < 1%' },
  'hurd-prize': { title: '马克·埃德温·赫德纪念奖', issuer: '阿德莱德大学', selectivity: '每年 1 名学生' },
  'summer-research': { title: '暑期科研奖学金', issuer: '阿德莱德大学', selectivity: '录取率 < 5%' },
  'global-citizen': { title: '全球公民卓越奖学金', issuer: '阿德莱德大学', selectivity: '录取率 < 10%' },
  'eg-widening': { title: 'EG Widening Participation 奖学金', issuer: 'Eurographics 协会', selectivity: '竞争性国际奖项' },
  icm: { title: '2024 ICM 美国大学生数学建模大赛 F 奖', issuer: 'COMAP', selectivity: '优胜队 < 2%' },
  'mathorcup-2024': { title: 'Mathorcup 数学建模挑战赛国家二等奖', issuer: '中国运筹学会', selectivity: '录取率 < 10%' },
  'mathorcup-bigdata': { title: '2023 Mathorcup 大数据挑战赛国家二等奖', issuer: '中国运筹学会', selectivity: '录取率 < 10%' },
};

const newsZh: Record<string, Partial<NewsItem>> = {
  'sensed-not-told-preprint': { title: '合作预印本已上线 arXiv：Sensed but Not Told: Hidden Physiological Adaptation Shapes LLM Persuasion（未告知的生理信号自适应如何影响 LLM 的说服效果）' },
  'momentum-first-exit-preprint': { title: '新预印本已上线 arXiv：Sampling and Curvature in First-Exit Comparisons for Momentum SGD（动量 SGD 首次逃逸比较中的采样与曲率）' },
  'ih-porto': { title: 'EndoExtract 亮相 ACM Interactive Health 2026', place: '葡萄牙 · 波尔图' },
  'eg-aachen': { title: '在 Eurographics 2026 口头报告 OUGS，并获得 EG Widening Participation 奖学金', place: '德国 · 亚琛' },
  'cmu-offer': { title: '获得卡内基梅隆大学录取' },
  'chi-accept': { title: 'Who Fails Where? 被 CHI 2026 Extended Abstracts 录用' },
  'harvard-offer': { title: '获得哈佛大学计算科学与工程硕士录取' },
  'ougs-accept': { title: '在 AIML 完成的第一作者论文 OUGS 被 Eurographics 2026（Computer Graphics Forum）录用' },
  'aiml-join': { title: '加入澳大利亚机器学习研究院（AIML）担任科研助理，研究 3D Gaussian Splatting', place: '澳大利亚 · 阿德莱德' },
};

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  }, [language]);
  const t = translations[language];
  const isZh = language === 'zh';

  const localizedEducation = isZh
    ? education.map(e => ({ ...e, ...(educationZh[e.id] ?? {}) }))
    : education;

  const localizedExperience = isZh
    ? experience.map(e => ({ ...e, ...(experienceZh[e.id] ?? {}) }))
    : experience;

  const localizedAwards = isZh
    ? awards.map(a => ({ ...a, ...(awardsZh[a.id] ?? {}) }))
    : awards;

  const localizedNews = isZh
    ? news.map(n => ({ ...n, ...(newsZh[n.id] ?? {}) }))
    : news;

  const navItems = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.news, href: '#news' },
    { label: t.nav.research, href: '#publications' },
    { label: t.nav.background, href: '#background' },
    { label: t.nav.skills, href: '#skills' },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <Nav
        language={language}
        onToggleLanguage={() => setLanguage(l => l === 'en' ? 'zh' : 'en')}
        navItems={navItems}
      />

      <main>
        <Hero
          isZh={isZh}
          heroPill={t.heroPill}
          heroTagline={t.heroTagline}
          aboutContent={isZh ? aboutTextZh : `${personalInfo.programIntro} ${personalInfo.about}`}
        />

        <Section id="news" label={t.sections.news}>
          <News items={localizedNews} language={language} />
        </Section>

        <Section id="publications" label={t.sections.research}>
          <div>
            {publications.map((pub, i) => (
              <PublicationEntry key={pub.id} pub={pub} index={i} />
            ))}
          </div>
        </Section>

        <Section id="background" label={t.sections.background}>
          <Timeline
            education={localizedEducation}
            experience={localizedExperience}
            awards={localizedAwards}
            isZh={isZh}
          />
        </Section>

        <Section id="skills" label={t.sections.skills}>
          <div className="skills">
            {[skills.programming, skills.stack, skills.viz].map(group => (
              <ul key={group[0]}>{group.map(item => <li key={item}>{item}</li>)}</ul>
            ))}
          </div>
        </Section>
      </main>
      <footer className="wrap">
        <p>© 2026 {personalInfo.name}</p>
        <ContactLinks />
      </footer>
    </MotionConfig>
  );
}

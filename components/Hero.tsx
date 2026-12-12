import { GitHubIcon, LinkedInIcon, GoogleScholarIcon, OrcidIcon, HuggingFaceIcon } from './Icons';
import { personalInfo } from '../data';
import Trefoil from './Trefoil';

const profiles = [
  ['Google Scholar', personalInfo.googleScholar, GoogleScholarIcon],
  ['GitHub', personalInfo.github, GitHubIcon],
  ['ORCID', personalInfo.orcid, OrcidIcon],
  ['LinkedIn', personalInfo.linkedin, LinkedInIcon],
  ['Hugging Face', personalInfo.huggingface, HuggingFaceIcon],
] as const;

export function ContactLinks() {
  return (
    <div className="contact">
      <a className="email" href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
      <div className="profiles">
        {profiles.map(([name, url, Icon]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer" title={name} aria-label={name}>
            <Icon className="w-5 h-5" />
          </a>
        ))}
      </div>
    </div>
  );
}

interface HeroProps {
  isZh: boolean;
  heroPill: string;
  heroTagline: readonly [string, string];
  aboutContent: string;
}

export default function Hero({ isZh, heroPill, heroTagline, aboutContent }: HeroProps) {
  return (
    <section id="about" className="wrap hero">
      <div className="identity">
        <p className="eyebrow">{heroPill}</p>
        <h1>{personalInfo.name}</h1>
      </div>
      <div className="sculpture"><Trefoil isZh={isZh} /></div>
      <div className="intro">
        <p className="affiliation">
          <span>{heroTagline[0]}</span><span className="divider"> · </span><span>{heroTagline[1]}</span>
        </p>
        <p className="statement">{aboutContent}</p>
        <ContactLinks />
      </div>
    </section>
  );
}

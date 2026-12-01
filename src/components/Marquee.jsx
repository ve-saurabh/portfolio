import { marqueeSkills } from '../data/content';

/* Endless skills ticker: the list is rendered twice and scrolled by half its width. */
export default function Marquee() {
  if (!marqueeSkills.length) return null;
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="track">
        {marqueeSkills.map((name) => <span key={name}>{name}</span>)}
        <span aria-hidden="true" />
        {marqueeSkills.map((name) => <span key={`dup-${name}`} aria-hidden="true">{name}</span>)}
      </div>
    </div>
  );
}

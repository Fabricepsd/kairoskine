import React from 'react';
import { Link } from 'react-router-dom';
import { DIRECT_ACCESS_POINTS } from '@/data/directAccess';

/** Éléments visuels partagés (même langage que la page d'accueil), sans animation JS : visibles dès le HTML prérendu. */

export const CUT = 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)';
export const CUT_BOTH = 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))';

export const Eyebrow = ({ children, center = false }) => (
  <div className={`flex items-center gap-4 mb-5 ${center ? 'justify-center' : ''}`}>
    <div className="h-[1px] w-12 bg-gold/50" />
    <span className="text-gold text-[10px] tracking-[0.3em] uppercase font-semibold">{children}</span>
    {center && <div className="h-[1px] w-12 bg-gold/50" />}
  </div>
);

export const SectionHeading = ({ eyebrow, children, sub }) => (
  <div className="mb-10">
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-off-white leading-tight">{children}</h2>
    {sub && <p className="text-off-white/50 font-light text-base max-w-xl mt-3">{sub}</p>}
  </div>
);

const btnBase =
  'inline-flex items-center justify-center px-8 py-4 font-bold uppercase tracking-[0.12em] text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black';

export const PrimaryButton = ({ href, to, children, ...rest }) => {
  const cls = `${btnBase} bg-gold text-deep-black hover:bg-gold-light`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  return (
    <a href={href} className={cls} {...(href && href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
    </a>
  );
};

export const SecondaryButton = ({ href, to, children, ...rest }) => {
  const cls = `${btnBase} border border-gold/40 text-gold hover:border-gold hover:bg-gold/5`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  return <a href={href} className={cls} {...rest}>{children}</a>;
};

/** Carte anthracite à coin coupé, bordure dorée au survol. */
export const Card = ({ children, className = '', as: Tag = 'div', ...rest }) => (
  <Tag
    className={`relative bg-anthracite border border-white/5 hover:border-gold/20 transition-colors duration-500 ${className}`}
    style={{ clipPath: CUT }}
    {...rest}
  >
    {children}
  </Tag>
);

export const Dot = () => (
  <span className="block w-2 h-2 rounded-full bg-gold mb-4" style={{ boxShadow: '0 0 8px rgba(150,165,117,0.5)' }} />
);

export const Chip = ({ children }) => (
  <span className="text-off-white/60 text-xs px-3 py-1.5 border border-gold/20 font-light tracking-wide">{children}</span>
);

/** En-tête de page : halo doré, fil d'Ariane, titre, intro, appels à l'action. */
export const PageHero = ({ crumb, eyebrow, title, accent, intro, children, chips = [] }) => (
  <header className="relative overflow-hidden bg-deep-black pt-32 pb-16 md:pt-44 md:pb-20">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-gold/5 blur-[160px] pointer-events-none" />
    <div className="container mx-auto px-6 md:px-8 max-w-5xl relative z-10">
      <nav aria-label="Fil d’Ariane" className="text-xs text-off-white/40 mb-10">
        <Link to="/" className="hover:text-gold transition-colors">Accueil</Link> / <span>{crumb}</span>
      </nav>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-off-white leading-[1.05] mb-6">
        {title} <span className="gold-gradient-text">{accent}</span>
      </h1>
      <p className="text-off-white/60 text-lg sm:text-xl font-light leading-relaxed max-w-2xl mb-8">{intro}</p>
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10">{chips.map((c) => <Chip key={c}>{c}</Chip>)}</div>
      )}
      <div className="flex flex-wrap gap-4">{children}</div>
    </div>
  </header>
);

export const Section = ({ children, alt = false }) => (
  <section className={`py-16 md:py-24 ${alt ? 'bg-anthracite/40' : 'bg-deep-black'}`}>
    <div className="container mx-auto px-6 md:px-8 max-w-5xl">{children}</div>
  </section>
);

/** FAQ sans JavaScript (details/summary), au style du site. */
export const Faq = ({ items }) => (
  <div className="space-y-3 max-w-3xl">
    {items.map((item) => (
      <details key={item.q} className="group bg-anthracite border border-white/5 open:border-gold/20 transition-colors">
        <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-6 py-5 text-off-white font-semibold">
          <span>{item.q}</span>
          <span className="text-gold text-xl leading-none transition-transform duration-300 group-open:rotate-45">+</span>
        </summary>
        <p className="px-6 pb-6 text-off-white/60 font-light leading-relaxed">{item.a}</p>
      </details>
    ))}
  </div>
);

export const Steps = ({ items }) => (
  <ol className="grid md:grid-cols-2 gap-5">
    {items.map((text, i) => (
      <li key={text}>
        <Card className="p-7 h-full">
          <span className="font-display text-4xl text-gold/70 block mb-3">{String(i + 1).padStart(2, '0')}</span>
          <p className="text-off-white/65 font-light leading-relaxed">{text}</p>
        </Card>
      </li>
    ))}
  </ol>
);

export const RelatedLinks = ({ links }) => (
  <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm border-t border-white/10 pt-8">
    {links.map((l) => (
      <Link key={l.to} to={l.to} className="text-gold hover:text-gold-light transition-colors">{l.label} →</Link>
    ))}
  </div>
);

/** Explication de l'accès direct (sans ordonnance). */
export const DirectAccessSection = ({ alt = false }) => (
  <Section alt={alt}>
    <SectionHeading
      eyebrow="Accès direct"
      sub="Vous pouvez consulter sans ordonnance. Si vous en avez une, c’est bien sûr possible aussi."
    >
      Venir sans ordonnance
    </SectionHeading>
    <div className="grid md:grid-cols-2 gap-5">
      {DIRECT_ACCESS_POINTS.map((pt) => (
        <Card key={pt.title} className="p-7">
          <Dot />
          <h3 className="text-off-white font-semibold uppercase tracking-wider text-sm mb-3">{pt.title}</h3>
          <p className="text-off-white/60 font-light leading-relaxed">{pt.text}</p>
        </Card>
      ))}
    </div>
  </Section>
);

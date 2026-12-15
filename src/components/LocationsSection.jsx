import React from 'react';
import { Link } from 'react-router-dom';
import { NAP, LOCATIONS } from '@/config/nap';
import { Card, Eyebrow, PrimaryButton } from '@/components/ui/PageParts';

const cards = [
  {
    loc: LOCATIONS.saintGenis,
    label: 'Saint-Genis-Laval',
    text: 'Au sud de Lyon, à quelques minutes d’Oullins, de Pierre-Bénite et de Brignais.',
    manual: '/therapie-manuelle-saint-genis-laval',
  },
  {
    loc: LOCATIONS.lyon7,
    label: 'Lyon 7',
    text: 'Au sein de Chevreul Santé, dans le 7e arrondissement de Lyon.',
    manual: '/therapie-manuelle-lyon',
  },
];

const LocationsSection = () => (
  <section id="lieux" className="py-24 md:py-32 bg-deep-black relative w-full overflow-hidden">
    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-gold/5 blur-[140px] pointer-events-none" />
    <div className="container mx-auto px-6 md:px-8 relative z-10">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <Eyebrow center>Deux lieux de consultation</Eyebrow>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-off-white mb-5 leading-tight">
          Deux cabinets, <span className="gold-gradient-text">une même approche</span>
        </h2>
        <p className="text-off-white/50 font-light text-base sm:text-lg">
          Séances individuelles de 30 minutes, thérapie manuelle et dry needling (puncture sèche) selon l’indication.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {cards.map(({ loc, label, text, manual }) => (
          <Card key={loc.key} as="article" className="p-8 md:p-10 flex flex-col group">
            <span className="block w-2 h-2 rounded-full bg-gold mb-5" style={{ boxShadow: '0 0 8px rgba(150,165,117,0.5)' }} />
            <h3 className="font-display text-3xl text-off-white mb-3 group-hover:text-gold transition-colors duration-300">{label}</h3>
            <address className="not-italic text-off-white/80 font-light leading-relaxed mb-3">
              {loc.streetAddress}
              <br />
              {loc.postalCode} {loc.city}
            </address>
            <p className="text-off-white/45 text-sm font-light leading-relaxed mb-8">{text}</p>

            <div className="mt-auto">
              <ul className="divide-y divide-white/5 border-y border-white/5 mb-8 text-sm">
                <li>
                  <Link to={loc.path} className="flex justify-between items-center py-3.5 text-off-white/70 hover:text-gold transition-colors duration-300">
                    <span>Dry needling</span>
                    <span aria-hidden="true" className="text-gold">→</span>
                  </Link>
                </li>
                <li>
                  <Link to={manual} className="flex justify-between items-center py-3.5 text-off-white/70 hover:text-gold transition-colors duration-300">
                    <span>Thérapie manuelle</span>
                    <span aria-hidden="true" className="text-gold">→</span>
                  </Link>
                </li>
              </ul>
              <PrimaryButton href={NAP.doctolibUrl}>Prendre rendez-vous</PrimaryButton>
            </div>
          </Card>
        ))}
      </div>

      <p className="text-center mt-12">
        <Link to="/pathologies-traitees" className="text-gold hover:text-gold-light text-sm tracking-wide transition-colors duration-300">
          Voir toutes les douleurs prises en charge →
        </Link>
      </p>
    </div>
  </section>
);

export default LocationsSection;

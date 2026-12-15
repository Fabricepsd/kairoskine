import React from 'react';
import { Link } from 'react-router-dom';
import { NAP, LOCATIONS } from '@/config/nap';

const MANUAL_PATH = {
  'saint-genis-laval': '/therapie-manuelle-saint-genis-laval',
  'lyon-7': '/therapie-manuelle-lyon',
};

const cards = [
  {
    loc: LOCATIONS.saintGenis,
    label: 'Cabinet Saint-Genis-Laval',
    text: 'Au sud de Lyon, à quelques minutes d’Oullins, de Pierre-Bénite et de Brignais.',
  },
  {
    loc: LOCATIONS.lyon7,
    label: 'Cabinet Lyon 7',
    text: 'Au sein de Chevreul Santé, dans le 7e arrondissement de Lyon.',
  },
];

const LocationsSection = () => (
  <section id="lieux" className="py-20 md:py-28 bg-deep-black relative w-full overflow-hidden">
    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    <div className="container mx-auto px-6 md:px-8 relative z-10">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <span className="text-gold text-[10px] tracking-[0.3em] uppercase font-semibold">Deux lieux de consultation</span>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-off-white mt-4 mb-4">
          Dry needling à <span className="gold-gradient-text">Lyon 7</span> et <span className="gold-gradient-text">Saint-Genis-Laval</span>
        </h2>
        <p className="text-off-white/55 font-light">
          Même approche, même praticien : séances individuelles de 30 minutes, thérapie manuelle et dry needling (puncture sèche) selon l’indication.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {cards.map(({ loc, label, text }) => (
          <article key={loc.key} className="bg-anthracite border border-white/5 p-6 md:p-8">
            <h3 className="font-display text-2xl text-off-white mb-2">{label}</h3>
            <address className="not-italic text-off-white/70 font-light mb-3">
              {loc.streetAddress}, {loc.postalCode} {loc.city}
            </address>
            <p className="text-off-white/50 text-sm font-light mb-6">{text}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <Link to={loc.path} className="text-gold hover:text-gold-light transition-colors duration-300 font-medium">
                Dry needling {loc.shortName} →
              </Link>
              <Link to={MANUAL_PATH[loc.key]} className="text-gold hover:text-gold-light transition-colors duration-300 font-medium">
                Thérapie manuelle {loc.shortName} →
              </Link>
              <a
                href={NAP.doctolibUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-off-white/60 hover:text-gold transition-colors duration-300"
              >
                Prendre rendez-vous
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="text-center text-off-white/50 text-sm font-light mt-8">
        <Link to="/pathologies-traitees" className="text-gold hover:text-gold-light transition-colors duration-300">
          Voir toutes les douleurs prises en charge →
        </Link>
      </p>
    </div>
  </section>
);

export default LocationsSection;

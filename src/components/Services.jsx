import Icon from './Icon';
import { useContactForm } from '../context/ContactContext';
import { spanAt } from '../lib/format';
import { servicesSection } from '../data/content';

export default function Services() {
  const { startWith } = useContactForm();
  const items = servicesSection.items;

  return (
    <section id="services" className="sec-tint">
      <div className="wrap">
        <div className="sh"><h2>{servicesSection.title}</h2>{servicesSection.intro && <p>{servicesSection.intro}</p>}</div>
        <div className="bento">
          {items.map((service, i) => {
            // An odd last card takes the full row.
            const span = items.length % 2 && i === items.length - 1 ? 'c12' : spanAt(i);
            const big = i === 0;
            return (
              <article key={service.title} className={`card ${span} svc${big ? ' big' : ''}`}>
                <span className="itile" aria-hidden="true"><Icon name={service.icon} /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {service.bestFor && <p className="for"><b>Best for:</b> {service.bestFor}</p>}
                <button type="button" className={`btn${big ? '' : ' ghost'}`} data-svc={service.type} onClick={() => startWith(service.type)}>
                  Start with this
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

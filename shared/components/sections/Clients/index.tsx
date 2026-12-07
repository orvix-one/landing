import './styles.css';
import Image from 'next/image';
import { CLIENTS } from '@/content/site';
import { TECH_LOGOS } from '@/content/tech-logos';

function Track({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="clients__track" aria-hidden={hidden || undefined}>
      {CLIENTS.items.map((client) => (
        <li key={client.name} className="clients__item clients__item--client">
          {client.logo ? (
            <Image src={client.logo} alt={client.name} width={140} height={40} />
          ) : (
            client.name
          )}
        </li>
      ))}
      {TECH_LOGOS.map((tech) => (
        <li key={tech.name} className="clients__item">
          {tech.path ? (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
              <path d={tech.path} />
            </svg>
          ) : (
            <span className="clients__monogram" aria-hidden="true">
              {tech.name.slice(0, 2)}
            </span>
          )}
          {tech.name}
        </li>
      ))}
    </ul>
  );
}

export function Clients() {
  return (
    <section className="clients" aria-labelledby="clientes-title">
      <div className="container">
        <h2 id="clientes-title" className="clients__title">
          {CLIENTS.label}
        </h2>
      </div>
      <div className="clients__marquee">
        <Track />
        <Track hidden />
      </div>
    </section>
  );
}

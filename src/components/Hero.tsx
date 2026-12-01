import { ArrowIcon, StarIcon } from './Icons';

export function Hero() {
  return (
    <section className="hero page-width">
      <div className="hero-grid">
        <h1>
          Uma boa história começa com a palavra{' '}
          <span className="fg-inline-bold">
            <span className="fg-inline-italic">
              <span className="fg-inline-font-normal">certa.</span>
            </span>
          </span>
          <StarIcon />
          <br />
        </h1>
        <div className="hero-aside">
          <p>
            Criatividade, sensibilidade e estratégia na medida para conectar pessoas, marcas e ideias.
          </p>
          <a href="#trabalhos" className="text-link">
            Conheça meu trabalho{' '}
            <span className="circle-arrow">
              <ArrowIcon />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}


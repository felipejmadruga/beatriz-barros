import aboutWritingImg from '../assets/about-writing.jpg';

export function AboutSection() {
  return (
    <section className="about-section" id="sobre">
      <div className="page-width about-grid">
        <div className="about-media">
          <img
            src={aboutWritingImg}
            alt="Caderno de anotações, textos impressos e notebook sobre mesa de trabalho"
            loading="lazy"
          />
        </div>
        <div className="about-content">
          <h2>
            <span className="fg-inline-italic">Por que eu escrevo?</span>
          </h2>
          <p>
            A possibilidade de transmitir ideias e conectar mundos que as palavras possuem sempre exerceu um fascínio
            sobre mim. E, à medida em que eu crescia, crescia também esse sentimento. Foi esse interesse que me fez
            ingressar no curso de Jornalismo pela Universidade Federal da Paraíba. A partir daí, colecionei experiências
            nas áreas de jornalismo, assessoria, gestão de redes sociais e copywriting, sempre buscando novas formas de
            unir pessoas, ideias e marcas.
          </p>
        </div>
      </div>
    </section>
  );
}


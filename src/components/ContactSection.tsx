import { useEffect, useState } from 'react';
import { CONTACT_EMAIL } from '../data/projects';
import { ArrowIcon } from './Icons';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <section className="contact-section" id="contato">
      <div className="container">
        <div className="contact-grid">
          <h2>
            Sua próxima história
            <br />
            começa com um <span className="fg-inline-italic">olá.</span>
          </h2>
          <a href={`mailto:${CONTACT_EMAIL}`} className="contact-circle" aria-label="Enviar e-mail">
            <ArrowIcon diagonal />
          </a>
        </div>
        <div className="contact-bottom">
          <p>
            Sua ideia já existe.
            <br />
            Agora é a hora de colocá-la em palavras, juntos.
          </p>
          <button type="button" className="email-button" aria-live="polite" onClick={handleCopyEmail}>
            {copied ? 'E-mail copiado!' : CONTACT_EMAIL}
          </button>
        </div>
      </div>
    </section>
  );
}


import { useState } from 'react';
import { ArrowIcon } from './Icons';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <a className="wordmark" href="#" aria-label="Beatriz Barros — início">
          Beatriz Barros
        </a>
        <button
          type="button"
          className="mobile-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fechar navegação' : 'Abrir navegação'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Fechar −' : 'Menu +'}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegação principal">
          <a href="#trabalhos" onClick={closeMenu}>
            Trabalhos
          </a>
          <a href="#sobre" onClick={closeMenu}>
            Sobre mim
          </a>
          <a href="#contato" className="nav-contact" onClick={closeMenu}>
            Vamos conversar <ArrowIcon diagonal />
          </a>
        </nav>
      </div>
    </header>
  );
}


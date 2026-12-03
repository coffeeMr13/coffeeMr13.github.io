import { ArrowDownRight, FileDown, MapPin, Phone, Terminal } from 'lucide-react';
import { CANDIDATE_PROFILE } from '../data/portfolioData';

export function HeroStation() {
  return (
    <section className="station-section" id="inicio" aria-labelledby="hero-title">
      <div className="panel-card panel-left">
        <h1 id="hero-title">Soporte IT Onsite, Hardware de Almacén y Sistemas</h1>

        <div className="meta-row">
          <span className="meta-tag meta-tag-amber">
            <MapPin size={14} aria-hidden="true" />
            <span>{CANDIDATE_PROFILE.location}</span>
          </span>
          <span className="meta-tag">
            <Terminal size={14} aria-hidden="true" />
            <span>PDA · Escáneres · Redes · Placas</span>
          </span>
        </div>

        <p className="lead-copy">
          Soy Caio Alexandre Silva Claro. Combino experiencia real en operativa de almacén con
          terminales PDA (Synergie ETT), reparación física de electrónica y desarrollo completo de
          aplicaciones de escaneo QR, cálculo operativo y modelado 3D.
        </p>

        <p>
          Pasa el cursor sobre el núcleo modular 3D o haz scroll para recorrer mis proyectos de
          ingeniería, simuladores interactivos y taller técnico orientados a centros logísticos
          automatizados en Ontígola.
        </p>

        <div className="actions-row">
          <a className="btn-primary" href="#operativa">
            <span>Probar Simulador IT</span>
            <ArrowDownRight size={16} aria-hidden="true" />
          </a>
          <a
            className="btn-secondary"
            href={`./${CANDIDATE_PROFILE.pdfFileName}`}
            download={CANDIDATE_PROFILE.pdfFileName}
          >
            <FileDown size={16} aria-hidden="true" />
            <span>CV en PDF (ATS)</span>
          </a>
          <a className="btn-secondary" href={CANDIDATE_PROFILE.phoneHref}>
            <Phone size={16} aria-hidden="true" />
            <span>{CANDIDATE_PROFILE.phoneDisplay}</span>
          </a>
        </div>

        <div className="spec-grid">
          <div>
            <span className="spec-label">Experiencia Almacén</span>
            <span className="spec-value">12 meses con PDA</span>
          </div>
          <div>
            <span className="spec-label">Distancia a Ontígola</span>
            <span className="spec-value">10 min (Ocaña)</span>
          </div>
          <div>
            <span className="spec-label">Sistemas Propios</span>
            <span className="spec-value">QR · NFC · Android · 3D</span>
          </div>
        </div>
      </div>
    </section>
  );
}

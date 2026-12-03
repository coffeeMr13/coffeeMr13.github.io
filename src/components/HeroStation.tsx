import { ArrowDownRight, FileDown, MapPin, Phone, Terminal } from 'lucide-react';
import { CANDIDATE_PROFILE } from '../data/portfolioData';

export function HeroStation() {
  return (
    <section className="editorial-section" id="inicio" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div>
          <h1 id="hero-title">Soporte IT Onsite, Hardware de Almacén y Sistemas</h1>

          <div className="meta-row">
            <span className="meta-tag meta-tag-gold">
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
            Aquí reúno mis proyectos reales, simuladores interactivos de incidencias en planta y
            trabajos de taller orientados a centros logísticos automatizados en Ontígola.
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
        </div>

        <aside className="hero-specs-panel" aria-label="Resumen operativo para ID Logistics">
          <div className="spec-row">
            <span className="spec-label">Experiencia Almacén</span>
            <span className="spec-value">12 meses con PDA (Synergie)</span>
          </div>
          <div className="spec-row">
            <span className="spec-label">Distancia a Ontígola</span>
            <span className="spec-value">10 min desde Ocaña · Presencial</span>
          </div>
          <div className="spec-row">
            <span className="spec-label">Hardware &amp; Taller</span>
            <span className="spec-value">Placas · Móviles · NFC/RFID</span>
          </div>
          <div className="spec-row">
            <span className="spec-label">Software Propio</span>
            <span className="spec-value">QR Wallet · Android APK · CAD 3D</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

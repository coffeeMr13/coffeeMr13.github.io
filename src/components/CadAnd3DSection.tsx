import { useState } from 'react';
import { Box, Layers } from 'lucide-react';
import { BLENDER_AND_3D_GALLERY, GalleryWork } from '../data/portfolioData';

interface CadAnd3DSectionProps {
  onOpenLightbox: (work: GalleryWork) => void;
}

export function CadAnd3DSection({ onOpenLightbox }: CadAnd3DSectionProps) {
  const [wallMm, setWallMm] = useState(1.2);
  const [heightMm, setHeightMm] = useState(16);
  const [baseMm, setBaseMm] = useState(3.2);

  const estimatedGrams = (wallMm * heightMm * 0.68 + baseMm * 1.4).toFixed(1);

  return (
    <section className="station-section station-wide" id="cad" aria-labelledby="cad-title">
      <div className="panel-card">
        <h2 id="cad-title">CookieCAD Studio · Diseño Paramétrico 3D y Utillaje</h2>

        <div className="meta-row">
          <span className="meta-tag meta-tag-amber">React 19 · Three.js · Clipper2</span>
          <span className="meta-tag">Exportación STL / 3MF</span>
          <span className="meta-tag">Aplicación Web + Escritorio (.exe)</span>
        </div>

        <p className="lead-copy">
          Software CAD propio (CookieCAD Studio / Cookie Cutter Architect) capaz de convertir
          siluetas 2D en mallas 3D sólidas listas para impresión. En entorno logístico e IT, esta
          capacidad permite fabricar soportes para PDAs, guías de cables y adaptadores a medida en
          cuestión de horas.
        </p>

        <div className="split-grid">
          <div className="ticket-detail-box">
            <h3>
              <Box size={18} aria-hidden="true" /> Parámetros de extrusión STL en vivo
            </h3>
            <p>Ajusta los grosores geométricos del generador booleano:</p>

            <div className="calc-form-grid">
              <div className="field-group">
                <label htmlFor="cad-wall">Pared de corte ({wallMm.toFixed(1)} mm)</label>
                <input
                  id="cad-wall"
                  type="range"
                  min={0.8}
                  max={2.4}
                  step={0.2}
                  value={wallMm}
                  onChange={(e) => setWallMm(Number(e.target.value))}
                />
              </div>
              <div className="field-group">
                <label htmlFor="cad-height">Altura extrusión ({heightMm} mm)</label>
                <input
                  id="cad-height"
                  type="range"
                  min={10}
                  max={28}
                  step={2}
                  value={heightMm}
                  onChange={(e) => setHeightMm(Number(e.target.value))}
                />
              </div>
              <div className="field-group">
                <label htmlFor="cad-base">Refuerzo de base ({baseMm.toFixed(1)} mm)</label>
                <input
                  id="cad-base"
                  type="range"
                  min={2.0}
                  max={6.0}
                  step={0.4}
                  value={baseMm}
                  onChange={(e) => setBaseMm(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="result-strip">
              <div className="result-cell">
                <span>Filamento PLA</span>
                <strong>{estimatedGrams} g</strong>
              </div>
              <div className="result-cell">
                <span>Tolerancia</span>
                <strong>0.20 mm</strong>
              </div>
              <div className="result-cell">
                <span>Formato</span>
                <strong>.STL / .3MF</strong>
              </div>
            </div>
          </div>

          <div>
            <h3>
              <Layers size={18} aria-hidden="true" /> Arquitectura geométrica del proyecto
            </h3>
            <ul className="feature-list">
              <li>
                <span>
                  <strong>Procesado booleano Clipper2 + Earcut:</strong> generación exacta de
                  contornos internos, rebordes y triangulación limpia sin errores de malla.
                </span>
              </li>
              <li>
                <span>
                  <strong>Visor WebGL integrado:</strong> inspección de piezas en tiempo real antes
                  de enviar a impresora FDM.
                </span>
              </li>
              <li>
                <span>
                  <strong>Aplicación práctica en almacén:</strong> diseño rápido de organizadores de
                  rack, clips de cableado y soportes para lectores o terminales.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <h3>Galería de Modelado Blender e Impresión 3D</h3>
        <div className="media-grid-3">
          {BLENDER_AND_3D_GALLERY.map((work) => (
            <figure key={work.id} className="media-figure">
              <button
                type="button"
                className="media-frame-btn"
                onClick={() => onOpenLightbox(work)}
                aria-label={`Ampliar imagen: ${work.title}`}
              >
                <img src={work.src} alt={work.alt} loading="lazy" decoding="async" />
              </button>
              <figcaption className="media-caption">
                <strong>{work.title}</strong>
                <span>{work.description}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

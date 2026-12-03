import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, ExternalLink, FileDown, Mail, Phone } from 'lucide-react';
import { CANDIDATE_PROFILE } from '../data/portfolioData';

export function ExecutiveCvSection() {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    void QRCode.toDataURL(CANDIDATE_PROFILE.portfolioUrl, {
      width: 220,
      margin: 1,
      color: {
        dark: '#0B0D10',
        light: '#EDF1F5'
      }
    }).then(setQrDataUrl);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="station-section station-wide" id="cv" aria-labelledby="cv-title">
      <div className="panel-card">
        <div className="ticket-top-line">
          <h2 id="cv-title">Currículum · Candidatura Soporte IT Onsite</h2>
          <a
            className="btn-primary"
            href={`./${CANDIDATE_PROFILE.pdfFileName}`}
            download={CANDIDATE_PROFILE.pdfFileName}
          >
            <FileDown size={16} aria-hidden="true" />
            <span>Descargar CV PDF (ATS)</span>
          </a>
        </div>

        <div className="cv-grid">
          <aside className="cv-sidebar" aria-label="Datos de contacto y código QR">
            <h3>{CANDIDATE_PROFILE.fullName}</h3>
            <p>{CANDIDATE_PROFILE.roleTarget}</p>
            <p>
              <strong>Ubicación:</strong> {CANDIDATE_PROFILE.location}
              <br />
              <strong>Disponibilidad:</strong> {CANDIDATE_PROFILE.availability}
            </p>

            <div className="actions-row">
              <a className="btn-secondary" href={CANDIDATE_PROFILE.phoneHref}>
                <Phone size={15} aria-hidden="true" />
                <span>{CANDIDATE_PROFILE.phoneDisplay}</span>
              </a>
              <a className="btn-secondary" href={`mailto:${CANDIDATE_PROFILE.email}`}>
                <Mail size={15} aria-hidden="true" />
                <span>{CANDIDATE_PROFILE.email}</span>
              </a>
              <button type="button" className="btn-secondary" onClick={() => void copyEmail()}>
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{copied ? 'Correo copiado' : 'Copiar correo'}</span>
              </button>
              <a
                className="btn-secondary"
                href={CANDIDATE_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>GitHub ({CANDIDATE_PROFILE.handle})</span>
              </a>
            </div>

            {qrDataUrl && (
              <div className="qr-box">
                <img
                  src={qrDataUrl}
                  alt="Código QR para abrir el portfolio técnico online de Caio Silva"
                />
                <span className="qr-label">coffeemr13.github.io</span>
              </div>
            )}
          </aside>

          <div>
            <div className="cv-block">
              <h3>Perfil Profesional</h3>
              <p>
                Perfil técnico orientado a soporte IT presencial en planta logística, diagnóstico y
                reparación física de dispositivos y creación de herramientas digitales propias.
                Experiencia previa real de 1 año en almacén trabajando con terminales PDA,
                control de referencias, preparación de pedidos y formación práctica a compañeros,
                residiendo a 10 minutos de Ontígola.
              </p>
            </div>

            <div className="cv-block">
              <h3>Experiencia Laboral y Técnica</h3>

              <article className="job-entry">
                <div className="job-header">
                  <strong>Operario Logístico con Terminal PDA · Synergie (ETT)</strong>
                  <span className="job-period">Julio 2024 – Julio 2025</span>
                </div>
                <p>
                  Operativa diaria en centro logístico: recepción, ubicación, preparación de pedidos,
                  embalaje, etiquetado y control de stock mediante terminal PDA y hojas Excel.
                  Apoyo directo y formación de nuevos compañeros para mejorar el rendimiento y la
                  calidad del servicio.
                </p>
              </article>

              <article className="job-entry">
                <div className="job-header">
                  <strong>Técnico de Reparación Hardware y Soporte Informático</strong>
                  <span className="job-period">Proyectos Propios y Taller</span>
                </div>
                <p>
                  Diagnóstico de averías, sustitución de pantallas y baterías, desmontaje completo e
                  inspección de placas base en dispositivos móviles y equipos informáticos.
                  Mantenimiento de puestos, conectividad y prototipado con lectores NFC/RFID en
                  Arduino.
                </p>
              </article>

              <article className="job-entry">
                <div className="job-header">
                  <strong>Desarrollo de Aplicaciones Web, Móviles y CAD 3D</strong>
                  <span className="job-period">Portfolio Técnico Activo</span>
                </div>
                <p>
                  Creación de Wallet Loyalty (Next.js + Supabase + QR dinámico), Calc 3D (Flutter +
                  SQLite, APK Android), Coffeex Nutri IA (Expo React Native + cámara) y CookieCAD
                  Studio (Three.js + exportación STL).
                </p>
              </article>
            </div>

            <div className="cv-block">
              <h3>Competencias Alineadas con Centro Logístico</h3>
              <ul className="feature-list">
                <li>
                  <span>
                    <strong>Dispositivos de Almacén:</strong> manejo diario de PDA, escáneres de
                    códigos, flujos de etiquetado, lectores NFC/RFID (MFRC522) y validación QR.
                  </span>
                </li>
                <li>
                  <span>
                    <strong>Soporte Onsite y Puestos:</strong> diagnóstico hardware/software,
                    desmontaje de equipos, revisión de conexiones y seguimiento estructurado de
                    incidencias.
                  </span>
                </li>
                <li>
                  <span>
                    <strong>Operativa y Trato Humano:</strong> comunicación clara con operarios y
                    responsables, formación a compañeros, autonomía bajo presión y disponibilidad
                    presencial inmediata en Ontígola.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

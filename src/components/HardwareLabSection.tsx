import { useRef, useState } from 'react';
import { Cpu, Pause, Play, Radio, Wrench } from 'lucide-react';
import {
  ARDUINO_NFC_SNIPPET,
  GalleryWork,
  HARDWARE_REPAIR_STEPS
} from '../data/portfolioData';

interface HardwareLabSectionProps {
  onOpenLightbox: (work: GalleryWork) => void;
}

const SAMPLE_UIDS = [
  'UID de la tarjeta: 04 A3 7E 92 B1 5C 80 (Tag Operario Almacén)',
  'UID de la tarjeta: D9 4B 11 08 (Llavero Acceso Cuarto IT)',
  'UID de la tarjeta: 7A C2 4F 19 E4 01 22 (Placa Identificación Zona Packing)'
];

export function HardwareLabSection({ onOpenLightbox }: HardwareLabSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [serialLog, setSerialLog] = useState<string[]>([
    'Listo para leer tarjetas NFC/RFID (MFRC522 @ 9600 baud)...',
    'Acerca una tarjeta o llavero al lector.'
  ]);
  const [scanIndex, setScanIndex] = useState(0);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const simulateNfcScan = () => {
    const entry = SAMPLE_UIDS[scanIndex % SAMPLE_UIDS.length];
    setScanIndex((i) => i + 1);
    setSerialLog((prev) => [`[${new Date().toLocaleTimeString('es-ES')}] ${entry}`, ...prev.slice(0, 5)]);
  };

  return (
    <section
      className="station-section station-wide"
      id="taller"
      aria-labelledby="taller-title"
    >
      <div className="panel-card">
        <h2 id="taller-title">Taller Hardware Onsite, Placas Base y Prototipado NFC / RFID</h2>

        <div className="meta-row">
          <span className="meta-tag meta-tag-amber">
            <Wrench size={14} aria-hidden="true" />
            <span>Desmontaje · Pantallas · Baterías · Placas</span>
          </span>
          <span className="meta-tag">
            <Cpu size={14} aria-hidden="true" />
            <span>Arduino SPI + Lector MFRC522</span>
          </span>
        </div>

        <p className="lead-copy">
          Diagnóstico físico de terminales, reparación de dispositivos móviles, revisión interna de
          placas base y pruebas reales con lectores NFC/RFID por bus SPI. Al hacer scroll hasta aquí,
          el modelo 3D del fondo muestra el despiece completo de capas del dispositivo.
        </p>

        <div className="split-grid">
          <div>
            <h3>Comprobación real tras reparación</h3>
            <div className="video-wrapper">
              <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="metadata"
                poster="./media/video-poster.webp"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source src="./media/terminado.mp4" type="video/mp4" />
              </video>
              <button
                type="button"
                className="video-control-btn"
                onClick={toggleVideo}
                aria-label={isPlaying ? 'Pausar vídeo de verificación' : 'Reproducir vídeo de verificación'}
              >
                {isPlaying ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                <span>{isPlaying ? 'Pausar comprobación' : 'Ver comprobación'}</span>
              </button>
            </div>
          </div>

          <div className="ticket-detail-box">
            <h3>
              <Radio size={18} aria-hidden="true" /> Lector NFC/RFID con Arduino (MFRC522)
            </h3>
            <p>
              Código real de lectura hexadecimal de identificadores UID por interfaz SPI aplicable a
              control de accesos, registro de equipos o identificación en planta.
            </p>
            <pre className="terminal-log">{ARDUINO_NFC_SNIPPET}</pre>

            <div className="actions-row">
              <button type="button" className="btn-primary" onClick={simulateNfcScan}>
                <Radio size={16} aria-hidden="true" />
                <span>Simular lectura NFC en Monitor Serie</span>
              </button>
            </div>

            <div className="terminal-log" role="status" aria-live="polite">
              {serialLog.join('\n')}
            </div>
          </div>
        </div>

        <h3>Proceso de intervención física en hardware</h3>
        <div className="media-grid-3">
          {HARDWARE_REPAIR_STEPS.map((step) => (
            <figure key={step.id} className="media-figure">
              <button
                type="button"
                className="media-frame-btn"
                onClick={() => onOpenLightbox(step)}
                aria-label={`Ampliar imagen: ${step.title}`}
              >
                <img src={step.src} alt={step.alt} loading="lazy" decoding="async" />
              </button>
              <figcaption className="media-caption">
                <strong>{step.title}</strong>
                <span>{step.description}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

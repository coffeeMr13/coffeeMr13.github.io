import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';

const projectRoot = path.resolve(import.meta.dirname, '..');
const publicPdfPath = path.join(projectRoot, 'public', 'CV_Caio_Silva_Soporte_IT.pdf');
const docsCvDir = 'C:\\Users\\coffee\\Documents\\cv';
const docsCvPdfPath = path.join(docsCvDir, 'CV_Caio_Silva_Soporte_IT_ID_Logistics.pdf');
const tempHtmlPath = path.join(projectRoot, '.impeccable', 'cv-print.html');

function findBrowser() {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No se encontró Microsoft Edge ni Google Chrome para imprimir el PDF ATS.');
}

async function main() {
  const browser = findBrowser();
  const qrSvg = await QRCode.toString('https://coffeemr13.github.io/', {
    type: 'svg',
    margin: 1,
    width: 96,
    color: { dark: '#0B0D10', light: '#FFFFFF' }
  });

  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>CV Caio Alexandre Silva Claro - Soporte IT Onsite</title>
<style>
  @page { size: A4; margin: 12mm 14mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: 'Segoe UI', Arial, sans-serif;
    color: #111827;
    background: #FFFFFF;
    font-size: 10pt;
    line-height: 1.42;
  }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-bottom: 2px solid #0B0D10;
    padding-bottom: 10px;
    margin-bottom: 12px;
    gap: 14px;
  }
  .header h1 {
    margin: 0 0 3px;
    font-size: 20pt;
    color: #0B0D10;
    letter-spacing: -0.02em;
  }
  .role {
    font-size: 11pt;
    font-weight: 700;
    color: #B45309;
    margin: 0 0 6px;
  }
  .contact {
    font-size: 9.2pt;
    color: #374151;
    margin: 0;
  }
  .contact a {
    color: #0B0D10;
    text-decoration: underline;
  }
  .qr-wrap {
    text-align: center;
    flex-shrink: 0;
  }
  .qr-wrap svg {
    width: 72px;
    height: 72px;
    display: block;
    margin: 0 auto 2px;
  }
  .qr-caption {
    font-size: 7.5pt;
    color: #374151;
  }
  h2 {
    font-size: 10.5pt;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #0B0D10;
    border-bottom: 1px solid #D1D5DB;
    padding-bottom: 3px;
    margin: 12px 0 7px;
  }
  p { margin: 0 0 6px; }
  .job { margin-bottom: 9px; }
  .job-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-weight: 700;
    font-size: 10pt;
  }
  .job-period {
    font-size: 9pt;
    color: #4B5563;
    font-weight: 600;
  }
  ul {
    margin: 3px 0 0;
    padding-left: 16px;
  }
  li { margin-bottom: 3px; }
  .skills-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 16px;
  }
  .skill-col strong {
    display: block;
    font-size: 9.5pt;
    color: #0B0D10;
    margin-bottom: 2px;
  }
  .footer-links {
    margin-top: 10px;
    padding-top: 6px;
    border-top: 1px solid #E5E7EB;
    font-size: 8.8pt;
    color: #374151;
  }
</style>
</head>
<body>
  <header class="header">
    <div>
      <h1>Caio Alexandre Silva Claro</h1>
      <p class="role">Soporte IT Onsite · Dispositivos de Almacén (PDA / QR / NFC) y Sistemas</p>
      <p class="contact">
        Ocaña, Toledo (10 min de Ontígola) · Disponibilidad presencial inmediata<br />
        Tel: +34 642 69 79 59 · Email: <a href="mailto:caiopra1@gmail.com">caiopra1@gmail.com</a><br />
        Portfolio Interactivo 3D: <a href="https://coffeemr13.github.io/">https://coffeemr13.github.io/</a> · GitHub: <a href="https://github.com/coffeeMr13">github.com/coffeeMr13</a>
      </p>
    </div>
    <div class="qr-wrap">
      ${qrSvg}
      <div class="qr-caption">Portfolio Web 3D</div>
    </div>
  </header>

  <section>
    <h2>Perfil Profesional</h2>
    <p>
      Perfil técnico orientado a soporte IT presencial en planta logística, diagnóstico y reparación física de hardware e infraestructura de puesto, combinado con desarrollo de software propio (apps móviles, escaneo QR y herramientas CAD 3D). Experiencia real de 1 año en centro logístico trabajando diariamente con terminales PDA, control de stock y formación práctica a compañeros, con residencia inmediata junto al Polígono de Ontígola.
    </p>
  </section>

  <section>
    <h2>Experiencia Laboral y Técnica</h2>

    <div class="job">
      <div class="job-head">
        <span>Operario Logístico con Terminal PDA · Synergie (ETT)</span>
        <span class="job-period">Julio 2024 – Julio 2025</span>
      </div>
      <ul>
        <li>Uso intensivo de terminales PDA, control de referencias, recepción, ubicación, preparación de pedidos, embalaje y etiquetado.</li>
        <li>Formación directa a compañeros de nuevo ingreso en operativa, uso de PDA y calidad de servicio, contribuyendo a mejorar el rendimiento del equipo.</li>
        <li>Seguimiento de datos y control operativo con hojas de cálculo Excel.</li>
      </ul>
    </div>

    <div class="job">
      <div class="job-head">
        <span>Técnico de Reparación Hardware, Soporte Informático y Prototipado</span>
        <span class="job-period">Proyectos Propios y Taller</span>
      </div>
      <ul>
        <li>Diagnóstico de averías, desmontaje completo, sustitución de pantallas y baterías e inspección de placas base en dispositivos móviles y equipos.</li>
        <li>Mantenimiento de puestos de trabajo, verificación de conectividad local y prototipado de lectura NFC/RFID (Arduino MFRC522 por bus SPI).</li>
      </ul>
    </div>

    <div class="job">
      <div class="job-head">
        <span>Desarrollo de Aplicaciones y Herramientas Operativas (Portfolio Técnico)</span>
        <span class="job-period">Proyectos Reales Publicados</span>
      </div>
      <ul>
        <li><strong>Wallet Loyalty (Next.js + Supabase):</strong> generación de tarjetas Apple/Google Wallet con códigos QR dinámicos de un solo uso y validación antifraude en servidor.</li>
        <li><strong>Calc 3D (Flutter · Android APK) y Coffeex Nutri IA (Expo React Native · APK):</strong> apps Android compiladas con escáner de cámara, cálculo de costes/amortización y base de datos SQLite.</li>
        <li><strong>CookieCAD Studio (React + Three.js):</strong> software CAD 3D con exportación STL/3MF para fabricación rápida de soportes, adaptadores y utillaje en impresión 3D.</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Competencias Clave para Entorno Logístico</h2>
    <div class="skills-grid">
      <div class="skill-col">
        <strong>Soporte Onsite y Dispositivos</strong>
        <p>Terminales PDA, pistolas/lectores de códigos, etiquetado, reparación física de equipos, sustitución rápida de puestos y soporte directo al usuario.</p>
      </div>
      <div class="skill-col">
        <strong>Infraestructura, Software y Operativa</strong>
        <p>Diagnóstico de conectividad Wi-Fi/LAN, identificación NFC/RFID y QR, flujos de seguimiento de incidencias, Excel, comunicación clara y turnos rotativos.</p>
      </div>
    </div>
  </section>

  <section>
    <h2>Formación y Habilidades Complementarias</h2>
    <ul>
      <li>Formación en Tecnología, Redes y Sistemas Digitales aplicados al desarrollo web, móvil y prototipado hardware.</li>
      <li>Formación en Salud del Deporte · Atención al cliente y ventas en tienda (comunicación directa y resolución de incidencias con usuarios).</li>
    </ul>
  </section>

  <div class="footer-links">
    Ver demostraciones interactivas, simulador de soporte onsite y vídeos reales de reparación en: <strong>https://coffeemr13.github.io/</strong>
  </div>
</body>
</html>`;

  fs.mkdirSync(path.dirname(tempHtmlPath), { recursive: true });
  fs.writeFileSync(tempHtmlPath, html, 'utf8');

  const fileUrl = `file:///${tempHtmlPath.replace(/\\/g, '/')}`;
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${publicPdfPath}`,
    fileUrl
  ]);

  fs.mkdirSync(docsCvDir, { recursive: true });
  fs.copyFileSync(publicPdfPath, docsCvPdfPath);

  console.log('PDF generado en:', publicPdfPath);
  console.log('Copia para InfoJobs guardada en:', docsCvPdfPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

import { useState } from 'react';
import { QrCode, RotateCcw, ShieldCheck } from 'lucide-react';

export function WalletProjectSection() {
  const [stamps, setStamps] = useState(3);
  const [token, setToken] = useState('WL-QR-8F3A-91C2');
  const [logs, setLogs] = useState<string[]>([
    '[SERVER] Tenant: coffeex-ontigola | Estado: Listo para verificación OTP/QR',
    '[SECURITY] Validación de sello en servidor activa (anti-fraude navegador)'
  ]);

  const generateAndScan = () => {
    const hex = Math.random().toString(16).slice(2, 6).toUpperCase();
    const hex2 = Math.random().toString(16).slice(2, 6).toUpperCase();
    const newToken = `WL-QR-${hex}-${hex2}`;
    setToken(newToken);

    setStamps((prev) => {
      if (prev >= 6) {
        setLogs((old) => [
          `[SCAN] Token ${newToken} validado -> Recompensa canjeada. Contador reiniciado (0/6).`,
          ...old.slice(0, 4)
        ]);
        return 0;
      }
      const next = prev + 1;
      setLogs((old) => [
        `[SCAN] Token de un solo uso ${newToken} consumido -> Visita registrada (${next}/6).`,
        ...old.slice(0, 4)
      ]);
      return next;
    });
  };

  const resetDemo = () => {
    setStamps(3);
    setLogs([
      '[SERVER] Demo reiniciada. Tarjeta Apple Wallet / Google Wallet sincronizada.',
      '[SECURITY] Rate-limiter y aislamiento multi-tenant verificados.'
    ]);
  };

  return (
    <section className="editorial-section" id="wallet" aria-labelledby="wallet-title">
      <h2 id="wallet-title">Wallet Loyalty · Tarjetas Apple &amp; Google Wallet + QR Antifraude</h2>
      <div className="gold-rule" aria-hidden="true" />

      <div className="split-grid">
        <div>
          <div className="meta-row">
            <span className="meta-tag meta-tag-gold">Next.js · TypeScript</span>
            <span className="meta-tag">Supabase Auth &amp; RLS</span>
            <span className="meta-tag">Apple &amp; Google Wallet</span>
          </div>

          <p className="lead-copy">
            Plataforma SaaS multi-cliente que desarrollé para generar pases nativos en Apple Wallet
            y Google Wallet con lectura rápida por QR de un solo uso y lógica segura en servidor.
          </p>

          <p>
            Aporta experiencia directa en identificación digital, emisión de tokens únicos sin
            duplicados, aislamiento de datos por centro y validación en tiempo real desde cualquier
            terminal.
          </p>

          <ul className="feature-list">
            <li>
              <ShieldCheck size={18} aria-hidden="true" />
              <span>
                <strong>Seguridad y control en servidor:</strong> los escaneos QR caducan tras su
                primer uso para impedir fraudes o relecturas en terminal.
              </span>
            </li>
          </ul>
        </div>

        <div className="surface-panel" aria-label="Simulador interactivo de tarjeta Wallet Loyalty">
          <div className="wallet-pass-head">
            <div className="wallet-brand">
              <img
                src="./media/coffeex-logo.png"
                alt="Logotipo del proyecto Wallet Loyalty Coffeex"
                className="wallet-logo"
              />
              <div>
                <strong>Pase Digital · Coffeex Loyalty</strong>
                <span className="spec-label">Token activo: {token}</span>
              </div>
            </div>
            <span className="meta-tag meta-tag-gold">{stamps} / 6 sellos</span>
          </div>

          <div className="stamps-track" aria-label="Progreso de visitas">
            {[1, 2, 3, 4, 5, 6].map((slot) => (
              <div
                key={slot}
                className={`stamp-slot${slot <= stamps ? ' is-filled' : ''}`}
              >
                {slot <= stamps ? 'OK' : `0${slot}`}
              </div>
            ))}
          </div>

          <div className="actions-row">
            <button type="button" className="btn-primary" onClick={generateAndScan}>
              <QrCode size={16} aria-hidden="true" />
              <span>
                {stamps >= 6
                  ? 'Escanear QR y canjear recompensa'
                  : 'Generar y escanear QR único'}
              </span>
            </button>
            <button type="button" className="btn-secondary" onClick={resetDemo}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>Reiniciar</span>
            </button>
          </div>

          <div className="terminal-log" role="status" aria-live="polite">
            {logs.join('\n')}
          </div>
        </div>
      </div>
    </section>
  );
}

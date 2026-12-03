import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ImmersiveStage } from './three/ImmersiveStage';
import { TopHudHeader } from './components/TopHudHeader';
import { HeroStation } from './components/HeroStation';
import { OnsiteTicketingSim } from './components/OnsiteTicketingSim';
import { WalletProjectSection } from './components/WalletProjectSection';
import { MobileAppsSection } from './components/MobileAppsSection';
import { CadAnd3DSection } from './components/CadAnd3DSection';
import { HardwareLabSection } from './components/HardwareLabSection';
import { ExecutiveCvSection } from './components/ExecutiveCvSection';
import { CANDIDATE_PROFILE, GalleryWork } from './data/portfolioData';

export function App() {
  const [lightboxWork, setLightboxWork] = useState<GalleryWork | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (lightboxWork && !dlg.open) {
      dlg.showModal();
    } else if (!lightboxWork && dlg.open) {
      dlg.close();
    }
  }, [lightboxWork]);

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido principal
      </a>

      <ImmersiveStage />

      <TopHudHeader />

      <main id="contenido" className="page-main" tabIndex={-1}>
        <HeroStation />
        <OnsiteTicketingSim />
        <WalletProjectSection />
        <MobileAppsSection />
        <CadAnd3DSection onOpenLightbox={setLightboxWork} />
        <HardwareLabSection onOpenLightbox={setLightboxWork} />
        <ExecutiveCvSection />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-note">
            © 2026 {CANDIDATE_PROFILE.fullName} · {CANDIDATE_PROFILE.location}
          </p>
          <p className="footer-note">
            Tel: {CANDIDATE_PROFILE.phoneDisplay} · {CANDIDATE_PROFILE.email}
          </p>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-label={lightboxWork ? lightboxWork.title : 'Vista ampliada'}
        onClose={() => setLightboxWork(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightboxWork(null);
        }}
      >
        {lightboxWork && (
          <div>
            <img src={lightboxWork.src} alt={lightboxWork.alt} />
            <div className="lightbox-bar">
              <div>
                <strong>{lightboxWork.title}</strong>
                <p className="footer-note">{lightboxWork.description}</p>
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setLightboxWork(null)}
                aria-label="Cerrar imagen ampliada"
              >
                <X size={16} aria-hidden="true" />
                <span>Cerrar</span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

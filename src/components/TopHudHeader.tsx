import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, FileDown } from 'lucide-react';
import { CANDIDATE_PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function TopHudHeader() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      bar.style.transform = 'scaleX(1)';
      return;
    }

    const tween = gsap.to(bar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25
      }
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <header className="top-header">
      <div className="top-header-inner">
        <a className="brand-link" href="#inicio">
          <span className="brand-mark" aria-hidden="true">
            <Cpu size={16} />
          </span>
          <span>Caio Silva · IT &amp; Sistemas</span>
        </a>

        <div className="status-pill">
          <span className="status-indicator" aria-hidden="true" />
          <span>Ocaña / Ontígola (11 km) · Disponible</span>
        </div>

        <nav className="top-nav" aria-label="Navegación principal">
          <a className="nav-link" href="#operativa">
            Operativa IT
          </a>
          <a className="nav-link" href="#wallet">
            Wallet &amp; QR
          </a>
          <a className="nav-link" href="#apps">
            Apps Móviles
          </a>
          <a className="nav-link" href="#cad">
            CAD &amp; 3D
          </a>
          <a className="nav-link" href="#taller">
            Hardware
          </a>
          <a className="nav-link" href="#cv">
            CV
          </a>
          <a
            className="btn-primary"
            href={`./${CANDIDATE_PROFILE.pdfFileName}`}
            download={CANDIDATE_PROFILE.pdfFileName}
          >
            <FileDown size={16} aria-hidden="true" />
            <span>Descargar CV</span>
          </a>
        </nav>
      </div>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>
    </header>
  );
}

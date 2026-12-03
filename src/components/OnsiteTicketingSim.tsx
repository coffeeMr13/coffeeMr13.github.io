import { useState } from 'react';
import { CheckCircle2, ClipboardList, Radio } from 'lucide-react';
import { ONSITE_TICKETS } from '../data/portfolioData';

type TicketStage = 'Asignado' | 'En diagnóstico in situ' | 'Resuelto';

const NEXT_STAGE: Record<TicketStage, TicketStage> = {
  Asignado: 'En diagnóstico in situ',
  'En diagnóstico in situ': 'Resuelto',
  Resuelto: 'Asignado'
};

export function OnsiteTicketingSim() {
  const [selectedId, setSelectedId] = useState<string>(ONSITE_TICKETS[0].id);
  const [stages, setStages] = useState<Record<string, TicketStage>>({
    'INC-2041': 'En diagnóstico in situ',
    'INC-2048': 'Asignado',
    'INC-2053': 'Asignado',
    'INC-2060': 'Resuelto'
  });

  const activeTicket =
    ONSITE_TICKETS.find((t) => t.id === selectedId) ?? ONSITE_TICKETS[0];
  const currentStage = stages[activeTicket.id] ?? 'Asignado';

  const advanceStage = () => {
    setStages((prev) => ({
      ...prev,
      [activeTicket.id]: NEXT_STAGE[currentStage]
    }));
  };

  return (
    <section
      className="station-section station-wide"
      id="operativa"
      aria-labelledby="operativa-title"
    >
      <div className="panel-card">
        <h2 id="operativa-title">Protocolo de Soporte IT Onsite y Gestión de Incidencias</h2>
        <p className="lead-copy">
          Simulación interactiva de cola de incidencias tipo ServiceNow aplicada a las necesidades
          reales de un centro logístico automatizado: PDAs, escáneres, Wi-Fi, puestos y proveedores.
        </p>

        <div className="split-grid">
          <div className="ticket-table" role="list" aria-label="Cola de incidencias de almacén">
            {ONSITE_TICKETS.map((ticket) => {
              const stage = stages[ticket.id] ?? 'Asignado';
              const isSelected = ticket.id === activeTicket.id;
              return (
                <button
                  key={ticket.id}
                  type="button"
                  className={`ticket-row-btn${isSelected ? ' is-selected' : ''}`}
                  onClick={() => setSelectedId(ticket.id)}
                >
                  <div className="ticket-top-line">
                    <span className="ticket-id">
                      {ticket.id} · {ticket.priority}
                    </span>
                    <span className={`ticket-status${stage === 'Resuelto' ? ' is-done' : ''}`}>
                      {stage}
                    </span>
                  </div>
                  <span className="ticket-title">{ticket.title}</span>
                  <span className="spec-label">{ticket.zone}</span>
                </button>
              );
            })}
          </div>

          <div className="ticket-detail-box">
            <h3>{activeTicket.title}</h3>
            <div className="meta-row">
              <span className="meta-tag meta-tag-amber">{activeTicket.id}</span>
              <span className="meta-tag">
                <Radio size={14} aria-hidden="true" />
                <span>{activeTicket.device}</span>
              </span>
              <span className="meta-tag">{activeTicket.resolutionTime}</span>
            </div>

            <p>{activeTicket.symptom}</p>

            <h3>Plan de actuación en planta</h3>
            <ol className="protocol-steps">
              {activeTicket.protocol.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <div className="actions-row">
              <button type="button" className="btn-primary" onClick={advanceStage}>
                {currentStage === 'Resuelto' ? (
                  <ClipboardList size={16} aria-hidden="true" />
                ) : (
                  <CheckCircle2 size={16} aria-hidden="true" />
                )}
                <span>
                  {currentStage === 'Asignado'
                    ? 'Iniciar diagnóstico in situ'
                    : currentStage === 'En diagnóstico in situ'
                      ? 'Marcar incidencia resuelta'
                      : 'Reabrir para verificación'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

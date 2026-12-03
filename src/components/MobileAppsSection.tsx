import { useMemo, useState } from 'react';
import { Calculator, Camera, Smartphone } from 'lucide-react';

export function MobileAppsSection() {
  // Exact parameters matching Calc 3D (cost_calculator.dart)
  const [weightG, setWeightG] = useState(42);
  const [printMinutes, setPrintMinutes] = useState(95);
  const [costPerGram, setCostPerGram] = useState(0.022);
  const [marginPercent, setMarginPercent] = useState(35);

  // Interactive meal preset for Coffeex Nutri IA
  const [mealPreset, setMealPreset] = useState<'desayuno' | 'comida' | 'postentreno'>('comida');

  const calcResult = useMemo(() => {
    const hours = Math.max(0, printMinutes) / 60;
    const material = Math.max(0, weightG) * Math.max(0, costPerGram);
    const electricity = (180 / 1000) * hours * 0.16;
    const wear = hours * 0.35;
    const labor = (10 / 60) * 12;
    const totalCost = material + electricity + wear + labor;

    const vat = 0.21;
    const margin = Math.min(0.85, Math.max(0, marginPercent) / 100);
    const denom = (1 - margin) / (1 + vat);
    const pvp = denom > 0 ? totalCost / denom : 0;
    const base = pvp / (1 + vat);
    const profit = base - totalCost;

    return {
      totalCost: totalCost.toFixed(2),
      pvp: pvp.toFixed(2),
      profit: profit.toFixed(2)
    };
  }, [weightG, printMinutes, costPerGram, marginPercent]);

  const nutriPresets = {
    desayuno: {
      title: 'Avena proteica, café solo y plátano',
      kcal: 445,
      protein: '31 g',
      carbs: '56 g',
      fat: '10 g',
      barcode: '8410076472199'
    },
    comida: {
      title: 'Arroz basmati con pechuga a la plancha y verduras',
      kcal: 620,
      protein: '48 g',
      carbs: '69 g',
      fat: '14 g',
      barcode: '8421349004120'
    },
    postentreno: {
      title: 'Yogur griego natural con nueces y frutos rojos',
      kcal: 360,
      protein: '24 g',
      carbs: '26 g',
      fat: '17 g',
      barcode: '8480000105523'
    }
  };

  const activeMeal = nutriPresets[mealPreset];

  return (
    <section className="editorial-section" id="apps" aria-labelledby="apps-title">
      <h2 id="apps-title">Aplicaciones Móviles · Calc 3D y Coffeex Nutri IA</h2>
      <div className="gold-rule" aria-hidden="true" />

      <div className="meta-row">
        <span className="meta-tag meta-tag-gold">Flutter · Dart · SQLite</span>
        <span className="meta-tag">React Native · Expo 58</span>
        <span className="meta-tag">APKs Android Compilados</span>
      </div>

      <p className="lead-copy">
        Dos aplicaciones reales compiladas en APK para Android: control técnico de costes
        operativos/amortización de maquinaria en <strong>Calc 3D</strong> y captura nutricional por
        cámara y códigos de barras en <strong>Coffeex Nutri IA</strong>.
      </p>

      <div className="split-grid">
        <div className="surface-panel">
          <h3>
            <Calculator size={18} aria-hidden="true" /> Calc 3D · Simulador en vivo
          </h3>
          <p>
            Calcula coste de material, consumo eléctrico en kWh, desgaste por hora de máquina, mano
            de obra, IVA (21 %) y margen neto en tiempo real.
          </p>

          <div className="calc-form-grid">
            <div className="field-group">
              <label htmlFor="calc-weight">Peso pieza (gramos)</label>
              <input
                id="calc-weight"
                type="number"
                className="field-input"
                min={1}
                max={2000}
                value={weightG}
                onChange={(e) => setWeightG(Number(e.target.value) || 0)}
              />
            </div>
            <div className="field-group">
              <label htmlFor="calc-mins">Tiempo máquina (min)</label>
              <input
                id="calc-mins"
                type="number"
                className="field-input"
                min={1}
                max={3000}
                value={printMinutes}
                onChange={(e) => setPrintMinutes(Number(e.target.value) || 0)}
              />
            </div>
            <div className="field-group">
              <label htmlFor="calc-gram">Coste material (€/g)</label>
              <input
                id="calc-gram"
                type="number"
                step="0.002"
                className="field-input"
                min={0.005}
                max={0.5}
                value={costPerGram}
                onChange={(e) => setCostPerGram(Number(e.target.value) || 0)}
              />
            </div>
            <div className="field-group">
              <label htmlFor="calc-margin">Margen objetivo (%)</label>
              <input
                id="calc-margin"
                type="number"
                className="field-input"
                min={5}
                max={80}
                value={marginPercent}
                onChange={(e) => setMarginPercent(Number(e.target.value) || 0)}
              />
            </div>
          </div>

          <div className="result-strip" aria-live="polite">
            <div className="result-cell">
              <span>Coste Real</span>
              <strong>{calcResult.totalCost} €</strong>
            </div>
            <div className="result-cell">
              <span>PVP c/ IVA</span>
              <strong>{calcResult.pvp} €</strong>
            </div>
            <div className="result-cell">
              <span>Beneficio</span>
              <strong>{calcResult.profit} €</strong>
            </div>
          </div>
        </div>

        <div className="surface-panel">
          <h3>
            <Smartphone size={18} aria-hidden="true" /> Coffeex Nutri IA (Expo Camera)
          </h3>
          <p>
            Aplicación móvil en React Native y Expo 58 con permisos de cámara para escaneo de
            códigos EAN-13, análisis de comidas y almacenamiento persistente en el dispositivo.
          </p>

          <div className="actions-row">
            <button
              type="button"
              className={mealPreset === 'desayuno' ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setMealPreset('desayuno')}
            >
              <Camera size={14} aria-hidden="true" />
              <span>Desayuno</span>
            </button>
            <button
              type="button"
              className={mealPreset === 'comida' ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setMealPreset('comida')}
            >
              <Camera size={14} aria-hidden="true" />
              <span>Comida</span>
            </button>
            <button
              type="button"
              className={mealPreset === 'postentreno' ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setMealPreset('postentreno')}
            >
              <Camera size={14} aria-hidden="true" />
              <span>Post-entreno</span>
            </button>
          </div>

          <div className="terminal-log">
            {`[EXPO-CAMERA] EAN-13: ${activeMeal.barcode} -> ${activeMeal.title}\n[MACROS] ${activeMeal.kcal} kcal · Prot: ${activeMeal.protein} · Carb: ${activeMeal.carbs} · Grasas: ${activeMeal.fat}`}
          </div>
        </div>
      </div>
    </section>
  );
}

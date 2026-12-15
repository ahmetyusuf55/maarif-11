import {
  CheckCircle2,
  RotateCcw,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeElectricFieldAt,
  getPresetCharges,
  isElectricFieldMissionComplete,
  type ChargePresetId,
} from './fizik-u1-u2-math';

const PRESETS: readonly { id: ChargePresetId; label: string }[] = [
  { id: 'dipol', label: 'Dipol (+, −)' },
  { id: 'iki-pozitif', label: 'İki Pozitif (+, +)' },
  { id: 'tek-pozitif', label: 'Tek Yük (+)' },
];

export function FizU2K1ElektrikAlanFaradayComponent() {
  const [preset, setPreset] = useState<ChargePresetId>('dipol');
  const [chargeMicroC, setChargeMicroC] = useState<number>(6);
  const [probeX, setProbeX] = useState<number>(0);
  const [faradayCage, setFaradayCage] = useState<boolean>(false);

  const [visitedPresets, setVisitedPresets] = useState<ChargePresetId[]>(['dipol']);
  const [observedFaradayZero, setObservedFaradayZero] = useState<boolean>(false);

  const charges = useMemo(
    () => getPresetCharges(preset, chargeMicroC),
    [preset, chargeMicroC],
  );

  const probe = useMemo(
    () => computeElectricFieldAt(probeX, 0, charges, faradayCage),
    [probeX, charges, faradayCage],
  );

  // Compute grid of electric field direction arrows
  const fieldVectors = useMemo(() => {
    const arrows: Array<{
      x: number;
      y: number;
      dx: number;
      dy: number;
      suppressed: boolean;
    }> = [];
    for (let gx = -168; gx <= 168; gx += 42) {
      for (let gy = -72; gy <= 72; gy += 36) {
        const tooCloseToCharge = charges.some(
          (c) => Math.hypot(gx - c.x, gy - c.y) < 26,
        );
        if (tooCloseToCharge) continue;
        const f = computeElectricFieldAt(gx, gy, charges, faradayCage);
        if (f.insideFaradayCage || f.magnitudeKNPerC < 0.1) {
          arrows.push({ x: gx, y: gy, dx: 0, dy: 0, suppressed: true });
        } else {
          const len = 13;
          const rad = (f.angleDeg * Math.PI) / 180;
          arrows.push({
            x: gx,
            y: gy,
            dx: Math.cos(rad) * len,
            dy: Math.sin(rad) * len,
            suppressed: false,
          });
        }
      }
    }
    return arrows;
  }, [charges, faradayCage]);

  useEffect(() => {
    setVisitedPresets((prev) => (prev.includes(preset) ? prev : [...prev, preset]));
  }, [preset]);

  useEffect(() => {
    if (probe.insideFaradayCage && probe.magnitudeKNPerC === 0) {
      setObservedFaradayZero(true);
    }
  }, [probe.insideFaradayCage, probe.magnitudeKNPerC]);

  const missionDone = isElectricFieldMissionComplete(
    visitedPresets.length >= 2,
    observedFaradayZero,
  );

  const handleReset = () => {
    setPreset('dipol');
    setChargeMicroC(6);
    setProbeX(0);
    setFaradayCage(false);
    setVisitedPresets(['dipol']);
    setObservedFaradayZero(false);
  };

  // SVG center (240, 128)
  const toSvgX = (x: number) => 240 + x;
  const toSvgY = (y: number) => 128 + y;

  return (
    <div
      data-testid="sim-fiz-elektrik-alan-faraday"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Elektrik Alan Haritası ve Faraday Kafesi */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Zap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Elektrik Alan Vektör Haritası ve Faraday Kafesi</span>
          </div>
          <span
            data-testid="efield-probe-val"
            className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300"
          >
            Sensör E = {probe.magnitudeKNPerC.toFixed(1)} kN/C
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Elektrik alan haritası ve Faraday kafesi, sensör alanı ${probe.magnitudeKNPerC} kN/C`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Elektrik Alan Vektör Izgarası */}
          {fieldVectors.map((v, i) =>
            v.suppressed ? (
              <circle
                key={i}
                cx={toSvgX(v.x)}
                cy={toSvgY(v.y)}
                r="1.5"
                className="fill-slate-300 dark:fill-slate-700"
              />
            ) : (
              <g key={i}>
                <line
                  x1={toSvgX(v.x - v.dx * 0.45)}
                  y1={toSvgY(v.y - v.dy * 0.45)}
                  x2={toSvgX(v.x + v.dx * 0.55)}
                  y2={toSvgY(v.y + v.dy * 0.55)}
                  className="stroke-sky-500/75 dark:stroke-sky-400/75"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle
                  cx={toSvgX(v.x + v.dx * 0.55)}
                  cy={toSvgY(v.y + v.dy * 0.55)}
                  r="2"
                  className="fill-sky-600 dark:fill-sky-300"
                />
              </g>
            ),
          )}

          {/* Faraday Kafesi (İletken Kabuk — İçeride E = 0) */}
          {faradayCage && (
            <g>
              <circle
                cx={toSvgX(0)}
                cy={toSvgY(0)}
                r="44"
                className="fill-emerald-50/90 stroke-emerald-600 dark:fill-emerald-950/80 dark:stroke-emerald-400"
                strokeWidth="3.5"
                strokeDasharray="7 3"
              />
              <text
                x={toSvgX(0)}
                y={toSvgY(-52)}
                textAnchor="middle"
                className="fill-emerald-700 text-[9.5px] font-bold dark:fill-emerald-300"
              >
                Faraday Kafesi (İç Bölge: E = 0)
              </text>
            </g>
          )}

          {/* Kaynak Yükler */}
          {charges.map((c, idx) => {
            const isPos = c.qMicroC > 0;
            return (
              <g key={idx}>
                <circle
                  cx={toSvgX(c.x)}
                  cy={toSvgY(c.y)}
                  r="17"
                  className={
                    isPos
                      ? 'fill-rose-600 stroke-rose-200 dark:fill-rose-500 dark:stroke-rose-900'
                      : 'fill-blue-600 stroke-blue-200 dark:fill-blue-500 dark:stroke-blue-900'
                  }
                  strokeWidth="2.5"
                />
                <text
                  x={toSvgX(c.x)}
                  y={toSvgY(c.y) + 4}
                  textAnchor="middle"
                  className="fill-white font-mono text-[11px] font-bold"
                >
                  {isPos ? `+${c.qMicroC}` : c.qMicroC}
                </text>
              </g>
            );
          })}

          {/* Hareketli Deneme Sensörü (+1 C) */}
          <g>
            <circle
              cx={toSvgX(probeX)}
              cy={toSvgY(0)}
              r="7.5"
              className="fill-amber-400 stroke-slate-900 dark:fill-amber-300 dark:stroke-slate-950"
              strokeWidth="2"
            />
            {!probe.insideFaradayCage && probe.magnitudeKNPerC > 0.5 && (
              <line
                x1={toSvgX(probeX)}
                y1={toSvgY(0)}
                x2={toSvgX(probeX) + Math.cos((probe.angleDeg * Math.PI) / 180) * 32}
                y2={toSvgY(0) + Math.sin((probe.angleDeg * Math.PI) / 180) * 32}
                className="stroke-amber-600 dark:stroke-amber-300"
                strokeWidth="2.75"
              />
            )}
            <text
              x={toSvgX(probeX)}
              y={toSvgY(24)}
              textAnchor="middle"
              className="fill-amber-800 font-mono text-[9px] font-semibold dark:fill-amber-200"
            >
              Sensör ({probe.insideFaradayCage ? 'E=0' : `${probe.magnitudeKNPerC} kN/C`})
            </text>
          </g>

          <text x="240" y="249" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">
            Alan çizgileri (+) yükten dışarı, (−) yüke içeri yönelir · E = k·|q| / d²
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Faraday Kafesi İlkesi:{' '}
          </span>
          İletken kapalı kabuk üzerindeki serbest elektronlar dış elektrik alanı dengeleyecek biçimde
          dış yüzeye dizilir; bu sayede kabuğun iç boşluğunda net elektrik alan her zaman{' '}
          <span className="font-mono font-semibold">E = 0</span> olur.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Yük Dizilimi
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  data-testid={`preset-${p.id}`}
                  onClick={() => setPreset(p.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    preset === p.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="efield-q-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Yük Büyüklüğü (|q|)
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {chargeMicroC} μC
              </span>
            </div>
            <input
              id="efield-q-slider"
              type="range"
              min={1}
              max={10}
              step={1}
              value={chargeMicroC}
              onChange={(e) => setChargeMicroC(Number(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="efield-probe-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Alan Sensörü Konumu (x)
              </label>
              <span className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                {probeX === 0 ? 'Merkez (0)' : `${probeX > 0 ? `+${probeX}` : probeX} cm`}
              </span>
            </div>
            <input
              id="efield-probe-slider"
              type="range"
              min={-140}
              max={140}
              step={10}
              value={probeX}
              onChange={(e) => setProbeX(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-600 dark:accent-amber-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="toggle-faraday-btn"
              onClick={() => {
                setFaradayCage((v) => !v);
                setProbeX(0);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                faradayCage
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
              }`}
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{faradayCage ? 'Faraday Kafesi: Aktif' : 'Faraday Kafesini Aç'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          </div>

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Bileşke Elektrik Alan
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {probe.magnitudeKNPerC.toFixed(1)} kN/C
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Elektrostatik Koruma
              </dt>
              <dd className="mt-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                {probe.insideFaradayCage ? 'Korumalı (E = 0)' : 'Açık Alan'}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="efield-mission-box"
          className={`rounded-xl border p-4 transition-colors ${
            missionDone
              ? 'border-emerald-300 bg-emerald-50/90 dark:border-emerald-800 dark:bg-emerald-950/40'
              : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
              {missionDone ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              )}
              <span>Keşif Görevi</span>
            </span>
            <span
              className={`text-xs font-semibold ${
                missionDone ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {missionDone
                ? 'Görev Tamamlandı'
                : `${Number(visitedPresets.length >= 2) + Number(observedFaradayZero)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            En az 2 farklı yük diziliminde alan çizgilerini inceleyin; ardından{' '}
            <strong className="font-semibold">Faraday Kafesi</strong> modunu açarak kafes
            içerisinde <span className="font-mono font-semibold">E = 0 kN/C</span> olduğunu
            doğrulayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU2K1ElektrikAlanFaradayComponent;

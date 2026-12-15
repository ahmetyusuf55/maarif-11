import {
  Atom,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeCollisionOutcome,
  isCollisionMissionComplete,
  type CollisionGeometry,
} from './kimya-t1-math';

export function KimT1K3CarpismaOdasiComponent() {
  const [kineticEnergy, setKineticEnergy] = useState<number>(45);
  const [activationEnergy, setActivationEnergy] = useState<number>(65);
  const [geometry, setGeometry] = useState<CollisionGeometry>('yanlis');

  const [observedIneffective, setObservedIneffective] = useState<boolean>(true);
  const [observedEffective, setObservedEffective] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeCollisionOutcome(kineticEnergy, activationEnergy, geometry),
    [kineticEnergy, activationEnergy, geometry],
  );

  useEffect(() => {
    if (!metrics.isEffectiveCollision) setObservedIneffective(true);
    else setObservedEffective(true);
  }, [metrics.isEffectiveCollision]);

  const missionDone = isCollisionMissionComplete(observedIneffective, observedEffective);

  const handleReset = () => {
    setKineticEnergy(45);
    setActivationEnergy(65);
    setGeometry('yanlis');
    setObservedIneffective(true);
    setObservedEffective(false);
  };

  return (
    <div
      data-testid="sim-kim-carpisma-hiz"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Atom className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Alt Mikro Çarpışma Odası (A₂ + B₂ → 2AB)</span>
          </div>
          <span
            data-testid="collision-status-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold ${
              metrics.isEffectiveCollision
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-rose-700 dark:text-rose-300'
            }`}
          >
            {metrics.isEffectiveCollision ? 'Etkin Çarpışma!' : 'Etkin Değil'}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Çarpışma teorisi odası: ${metrics.outcomeLabel}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* 3 Aşama Kutusu: Önce -> Çarpışma Anı -> Sonra */}
          <rect x="18" y="24" width="134" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-800" />
          <text x="85" y="42" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold dark:fill-slate-400">
            1. YAKLAŞMA
          </text>

          <rect
            x="168"
            y="24"
            width="144"
            height="162"
            rx="10"
            className={
              metrics.isEffectiveCollision
                ? 'fill-emerald-50/70 stroke-emerald-300 dark:fill-emerald-950/40 dark:stroke-emerald-800'
                : 'fill-rose-50/60 stroke-rose-200 dark:fill-rose-950/30 dark:stroke-rose-900'
            }
          />
          <text x="240" y="42" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] font-semibold dark:fill-slate-300">
            2. ÇARPIŞMA ANI
          </text>

          <rect x="328" y="24" width="134" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-800" />
          <text x="395" y="42" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold dark:fill-slate-400">
            3. SONUÇ
          </text>

          {/* 1. Yaklaşma Molekülleri (A2 mavi, B2 turuncu) */}
          {geometry === 'uygun' ? (
            <>
              <circle cx="52" cy="96" r="11" className="fill-indigo-600" />
              <circle cx="52" cy="120" r="11" className="fill-indigo-600" />
              <circle cx="116" cy="96" r="11" className="fill-amber-500" />
              <circle cx="116" cy="120" r="11" className="fill-amber-500" />
              <text x="85" y="156" textAnchor="middle" className="fill-emerald-700 text-[9px] font-semibold dark:fill-emerald-300">
                Paralel (Uygun)
              </text>
            </>
          ) : (
            <>
              <circle cx="46" cy="108" r="11" className="fill-indigo-600" />
              <circle cx="68" cy="108" r="11" className="fill-indigo-600" />
              <circle cx="112" cy="96" r="11" className="fill-amber-500" />
              <circle cx="112" cy="120" r="11" className="fill-amber-500" />
              <text x="85" y="156" textAnchor="middle" className="fill-rose-700 text-[9px] font-semibold dark:fill-rose-300">
                T-Tipi (Uygunsuz)
              </text>
            </>
          )}

          {/* 2. Çarpışma Anı (Aktifleşmiş Kompleks veya Geri Sekme) */}
          {metrics.isEffectiveCollision ? (
            <g>
              <rect x="206" y="76" width="68" height="62" rx="12" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-900/50 dark:stroke-emerald-400" strokeDasharray="4 3" strokeWidth="2" />
              <circle cx="226" cy="96" r="11" className="fill-indigo-600" />
              <circle cx="226" cy="120" r="11" className="fill-indigo-600" />
              <circle cx="254" cy="96" r="11" className="fill-amber-500" />
              <circle cx="254" cy="120" r="11" className="fill-amber-500" />
              <text x="240" y="156" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] font-bold dark:fill-emerald-300">
                [A₂B₂]‡ Kompleksi
              </text>
            </g>
          ) : (
            <g>
              <circle cx="218" cy="108" r="11" className="fill-indigo-600" />
              <circle cx="238" cy="108" r="11" className="fill-indigo-600" />
              <circle cx="262" cy="96" r="11" className="fill-amber-500" />
              <circle cx="262" cy="120" r="11" className="fill-amber-500" />
              <text x="240" y="156" textAnchor="middle" className="fill-rose-700 font-mono text-[9px] font-bold dark:fill-rose-300">
                Esnek Sekme!
              </text>
            </g>
          )}

          {/* 3. Sonuç Molekülleri */}
          {metrics.isEffectiveCollision ? (
            <g>
              <circle cx="378" cy="88" r="11" className="fill-indigo-600" />
              <circle cx="400" cy="88" r="11" className="fill-amber-500" />
              <circle cx="378" cy="126" r="11" className="fill-indigo-600" />
              <circle cx="400" cy="126" r="11" className="fill-amber-500" />
              <text x="395" y="158" textAnchor="middle" className="fill-emerald-700 font-mono text-[9.5px] font-bold dark:fill-emerald-300">
                2 AB Ürünü Oluştu
              </text>
            </g>
          ) : (
            <g>
              <circle cx="362" cy="108" r="11" className="fill-indigo-600" />
              <circle cx="382" cy="108" r="11" className="fill-indigo-600" />
              <circle cx="422" cy="96" r="11" className="fill-amber-500" />
              <circle cx="422" cy="120" r="11" className="fill-amber-500" />
              <text x="395" y="158" textAnchor="middle" className="fill-rose-700 font-mono text-[9.5px] font-bold dark:fill-rose-300">
                A₂ + B₂ (Değişmedi)
              </text>
            </g>
          )}

          {/* Enerji Karşılaştırma Çubuğu */}
          <rect x="28" y="202" width="424" height="16" rx="8" className="fill-slate-100 dark:fill-slate-800" />
          <rect
            x="28"
            y="202"
            width={Math.min(424, (kineticEnergy / 120) * 424)}
            height="16"
            rx="8"
            className={metrics.hasEnoughEnergy ? 'fill-emerald-500' : 'fill-amber-500'}
          />
          {/* E_a Eşik Çizgisi */}
          <line
            x1={28 + (activationEnergy / 120) * 424}
            y1="196"
            x2={28 + (activationEnergy / 120) * 424}
            y2="224"
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth="2.5"
          />
          <text x="240" y="248" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-semibold dark:fill-slate-300">
            E_k = {kineticEnergy} kJ {metrics.hasEnoughEnergy ? '≥' : '<'} E_a = {activationEnergy} kJ · Geometri: {geometry === 'uygun' ? 'Uygun' : 'Uygunsuz'}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Çarpışma Teorisi: </span>
          {metrics.outcomeLabel}
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Çarpışma Geometrisi
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                data-testid="geo-uygun"
                onClick={() => setGeometry('uygun')}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  geometry === 'uygun'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Uygun Doğrultu
              </button>
              <button
                type="button"
                data-testid="geo-yanlis"
                onClick={() => setGeometry('yanlis')}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  geometry === 'yanlis'
                    ? 'border-rose-600 bg-rose-50 text-rose-800 dark:border-rose-400 dark:bg-rose-950/60 dark:text-rose-300'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Uygunsuz Doğrultu
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="col-ek-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Tanecik Kinetik Enerjisi (E_k)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {kineticEnergy} kJ
              </span>
            </div>
            <input
              id="col-ek-slider"
              type="range"
              min={20}
              max={110}
              step={5}
              value={kineticEnergy}
              onChange={(e) => setKineticEnergy(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="col-ea-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Aktifleşme Enerjisi (E_a)
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {activationEnergy} kJ
              </span>
            </div>
            <input
              id="col-ea-slider"
              type="range"
              min={40}
              max={95}
              step={5}
              value={activationEnergy}
              onChange={(e) => setActivationEnergy(Number(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
            />
          </div>

          <div className="flex justify-end">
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Enerji Koşulu</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
                {metrics.hasEnoughEnergy ? 'Yeterli (E_k ≥ E_a)' : 'Yetersiz'}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Etkin Çarpışma Oranı</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                %{metrics.effectiveRatePct}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="collision-mission-box"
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
                : `${Number(observedIneffective) + Number(observedEffective)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce etkin olmayan bir çarpışmayı inceleyin; ardından <strong className="font-semibold">Uygun Doğrultu</strong>yu
            seçip kinetik enerjiyi <span className="font-mono font-semibold">E_a</span> üzerine çıkararak
            ürün (2 AB) oluşturun.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT1K3CarpismaOdasiComponent;

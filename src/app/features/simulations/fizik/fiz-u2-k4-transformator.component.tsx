import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeTransformerMetrics,
  isTransformerMissionComplete,
} from './fizik-u2-u3-math';

export function FizU2K4TransformatorComponent() {
  const [np, setNp] = useState<number>(200);
  const [ns, setNs] = useState<number>(100);
  const [vpVolts, setVpVolts] = useState<number>(220);
  const [isAc, setIsAc] = useState<boolean>(true);

  const [observedDcZero, setObservedDcZero] = useState<boolean>(false);
  const [observedStepUpAc, setObservedStepUpAc] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeTransformerMetrics(np, ns, vpVolts, isAc, 1200),
    [np, ns, vpVolts, isAc],
  );

  useEffect(() => {
    if (!isAc && metrics.outputVolts === 0) setObservedDcZero(true);
    if (isAc && ns > np) setObservedStepUpAc(true);
  }, [isAc, metrics.outputVolts, ns, np]);

  const missionDone = isTransformerMissionComplete(observedDcZero, observedStepUpAc);

  const handleReset = () => {
    setNp(200);
    setNs(100);
    setVpVolts(220);
    setIsAc(true);
    setObservedDcZero(false);
    setObservedStepUpAc(false);
  };

  const pTurnsDraw = Math.min(8, Math.max(3, Math.round(np / 75)));
  const sTurnsDraw = Math.min(10, Math.max(3, Math.round(ns / 100)));

  return (
    <div
      data-testid="sim-fiz-transformator"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Demir Çekirdekli Transformatör Diyagramı */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Zap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>İdeal Transformatör ve Güç İletim Tezgahı</span>
          </div>
          <span
            data-testid="transformer-mode-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold ${
              isAc
                ? 'text-indigo-700 dark:text-indigo-300'
                : 'text-rose-700 dark:text-rose-300'
            }`}
          >
            {metrics.modeLabel}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Transformatör diyagramı, giriş ${vpVolts} volt ${isAc ? 'AC' : 'DC'}, çıkış ${metrics.outputVolts} volt`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Demir Çekirdek Çerçevesi */}
          <rect
            x="130"
            y="48"
            width="220"
            height="156"
            rx="12"
            className="fill-slate-200 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-500"
            strokeWidth="2"
          />
          <rect
            x="172"
            y="84"
            width="136"
            height="84"
            rx="6"
            className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600"
            strokeWidth="1.5"
          />

          {/* Değişen Manyetik Akı Çizgileri (yalnızca AC'de) */}
          {isAc ? (
            <rect
              x="151"
              y="66"
              width="178"
              height="120"
              rx="8"
              fill="none"
              className="stroke-sky-500 dark:stroke-sky-400"
              strokeWidth="2"
              strokeDasharray="7 5"
            />
          ) : (
            <text
              x="240"
              y="130"
              textAnchor="middle"
              className="fill-rose-700 text-[10px] font-bold dark:fill-rose-300"
            >
              DC: ΔΦ/Δt = 0 (Akı Sabit!)
            </text>
          )}
          {isAc && (
            <text x="240" y="130" textAnchor="middle" className="fill-sky-700 font-mono text-[9.5px] font-semibold dark:fill-sky-300">
              Değişen Akı (ΔΦ/Δt)
            </text>
          )}

          {/* Primer Bobin (Sol Kol) */}
          {Array.from({ length: pTurnsDraw }).map((_, i) => {
            const y = 78 + (i / Math.max(1, pTurnsDraw - 1)) * 96;
            return (
              <line
                key={`p-${i}`}
                x1="120"
                y1={y}
                x2="178"
                y2={y}
                className="stroke-indigo-600 dark:stroke-indigo-400"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            );
          })}

          {/* Sekonder Bobin (Sağ Kol) */}
          {Array.from({ length: sTurnsDraw }).map((_, i) => {
            const y = 74 + (i / Math.max(1, sTurnsDraw - 1)) * 104;
            return (
              <line
                key={`s-${i}`}
                x1="302"
                y1={y}
                x2="360"
                y2={y}
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            );
          })}

          {/* Sol Giriş Kaynağı Kutusu */}
          <rect
            x="22"
            y="88"
            width="84"
            height="76"
            rx="10"
            className={
              isAc
                ? 'fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/60 dark:stroke-indigo-400'
                : 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/60 dark:stroke-rose-400'
            }
            strokeWidth="1.75"
          />
          <text x="64" y="110" textAnchor="middle" className="fill-slate-700 text-[9px] font-bold dark:fill-slate-200">
            Primer ({isAc ? 'AC' : 'DC'})
          </text>
          <text x="64" y="130" textAnchor="middle" className="fill-indigo-800 font-mono text-xs font-bold dark:fill-indigo-200">
            {vpVolts} V
          </text>
          <text x="64" y="148" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">
            Np = {np}
          </text>

          {/* Sağ Çıkış Voltmetresi Kutusu */}
          <rect
            x="374"
            y="88"
            width="84"
            height="76"
            rx="10"
            className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-400"
            strokeWidth="1.75"
          />
          <text x="416" y="110" textAnchor="middle" className="fill-slate-700 text-[9px] font-bold dark:fill-slate-200">
            Sekonder Çıkış
          </text>
          <text x="416" y="130" textAnchor="middle" className="fill-emerald-800 font-mono text-xs font-bold dark:fill-emerald-200">
            {metrics.outputVolts} V
          </text>
          <text x="416" y="148" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">
            Ns = {ns}
          </text>

          <text x="240" y="242" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
            Vs / Vp = Ns / Np = {metrics.turnsRatio} · İdeal Güç: P = 1200 W (Sabit)
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Yüksek Gerilimle İletim:{' '}
          </span>
          Yükseltici transformatör enerji üretmez (<span className="font-mono">Vp·Ip = Vs·Is</span>);
          gerilimi yükseltip akımı düşürerek hatlardaki ısı kaybını (
          <span className="font-mono font-semibold">I²·R</span>) dramatik biçimde azaltır.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Giriş Akım Türü
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                data-testid="input-ac-btn"
                onClick={() => setIsAc(true)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isAc
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                AC (Alternatif Akım)
              </button>
              <button
                type="button"
                data-testid="input-dc-btn"
                onClick={() => setIsAc(false)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  !isAc
                    ? 'border-rose-700 bg-rose-700 text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                DC (Doğru Akım)
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="tr-np-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Primer Sarım (Np)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {np}
              </span>
            </div>
            <input
              id="tr-np-slider"
              type="range"
              min={100}
              max={600}
              step={50}
              value={np}
              onChange={(e) => setNp(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="tr-ns-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Sekonder Sarım (Ns)
              </label>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {ns}
              </span>
            </div>
            <input
              id="tr-ns-slider"
              type="range"
              min={50}
              max={1000}
              step={50}
              value={ns}
              onChange={(e) => setNs(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-600 dark:accent-emerald-400"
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Çıkış Gerilimi (Vs)
              </dt>
              <dd
                data-testid="transformer-vs-val"
                className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300"
              >
                {metrics.outputVolts} V
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Sekonder Akım / Hat Kaybı
              </dt>
              <dd className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {metrics.secondaryCurrentA} A · %{metrics.lineLossRelativePct}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="transformer-mission-box"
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
                : `${Number(observedDcZero) + Number(observedStepUpAc)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce <strong className="font-semibold">DC</strong> seçerek çıkış geriliminin{' '}
            <span className="font-mono font-semibold">0 V</span> olduğunu kanıtlayın; ardından{' '}
            <strong className="font-semibold">AC</strong> modunda{' '}
            <span className="font-mono font-semibold">Ns &gt; Np</span> yaparak yükseltici
            transformatör oluşturun.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU2K4TransformatorComponent;

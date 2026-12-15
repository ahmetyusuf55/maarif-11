import {
  Activity,
  CheckCircle2,
  GitBranch,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeBloodGlucoseState,
  computeThyroidAxis,
  isEndocrineMissionComplete,
  type EndocrineScenario,
} from './homeostazi-math';

type EndocrineTab = 'glikoz' | 'tiroid';

export function BiyoT2K2EndokrinDengeComponent() {
  const [activeTab, setActiveTab] = useState<EndocrineTab>('glikoz');
  const [scenario, setScenario] = useState<EndocrineScenario>('ogun');
  const [timeMin, setTimeMin] = useState<number>(30);
  const [thyroxinePct, setThyroxinePct] = useState<number>(50);

  const [testedMeal, setTestedMeal] = useState<boolean>(false);
  const [testedFasting, setTestedFasting] = useState<boolean>(false);
  const [testedThyroidSuppression, setTestedThyroidSuppression] =
    useState<boolean>(false);

  const glucose = useMemo(
    () => computeBloodGlucoseState(scenario, timeMin),
    [scenario, timeMin],
  );
  const thyroid = useMemo(
    () => computeThyroidAxis(thyroxinePct),
    [thyroxinePct],
  );

  useEffect(() => {
    if (activeTab === 'glikoz' && scenario === 'ogun') setTestedMeal(true);
    if (activeTab === 'glikoz' && scenario === 'aclik') setTestedFasting(true);
    if (activeTab === 'tiroid' && thyroxinePct >= 75) setTestedThyroidSuppression(true);
  }, [activeTab, scenario, thyroxinePct]);

  const missionDone = isEndocrineMissionComplete(
    testedMeal,
    testedFasting,
    testedThyroidSuppression,
  );

  const handleReset = () => {
    setActiveTab('glikoz');
    setScenario('ogun');
    setTimeMin(30);
    setThyroxinePct(50);
    setTestedMeal(false);
    setTestedFasting(false);
    setTestedThyroidSuppression(false);
  };

  const glucosePoints = glucose.curveMgDl
    .map((val, idx) => {
      const x = 52 + idx * 66;
      const y = 212 - ((val - 40) / 150) * 165;
      return `${x.toFixed(1)},${Math.max(36, Math.min(218, y)).toFixed(1)}`;
    })
    .join(' ');

  const cursorX = 52 + (timeMin / 120) * (6 * 66);
  const cursorY = Math.max(
    36,
    Math.min(218, 212 - ((glucose.bloodGlucoseMgDl - 40) / 150) * 165),
  );
  const normalBandTop = 212 - ((105 - 40) / 150) * 165;
  const normalBandBot = 212 - ((80 - 40) / 150) * 165;

  return (
    <div
      data-testid="sim-biyo-endokrin-denge"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              data-testid="tab-glikoz"
              onClick={() => setActiveTab('glikoz')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'glikoz'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>İnsülin – Glukagon</span>
            </button>
            <button
              type="button"
              data-testid="tab-tiroid"
              onClick={() => setActiveTab('tiroid')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'tiroid'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              <span>TSH – Tiroksin Ekseni</span>
            </button>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {activeTab === 'glikoz'
              ? `${glucose.bloodGlucoseMgDl} mg/dL`
              : `Tiroksin: %${thyroid.thyroxinePct}`}
          </span>
        </div>

        {activeTab === 'glikoz' ? (
          <svg
            viewBox="0 0 480 250"
            role="img"
            aria-label={`Kan glikoz seviyesi grafiği, mevcut değer ${glucose.bloodGlucoseMgDl} mg/dL`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Normal Glikoz Bandı (80-105 mg/dL) */}
            <rect
              x="48"
              y={normalBandTop}
              width="408"
              height={normalBandBot - normalBandTop}
              className="fill-emerald-500/12 dark:fill-emerald-400/15"
            />
            <text
              x="452"
              y={normalBandTop + 11}
              textAnchor="end"
              className="fill-emerald-700 text-[8.5px] font-semibold dark:fill-emerald-300"
            >
              Normal Aralık (80–105 mg/dL)
            </text>

            {[60, 100, 140, 180].map((val) => {
              const y = 212 - ((val - 40) / 150) * 165;
              return (
                <g key={val}>
                  <line
                    x1="48"
                    y1={y}
                    x2="456"
                    y2={y}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeWidth="1"
                  />
                  <text
                    x="42"
                    y={y + 3}
                    textAnchor="end"
                    className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            <polyline
              points={glucosePoints}
              fill="none"
              className="stroke-blue-600 dark:stroke-blue-400"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1={cursorX}
              y1="30"
              x2={cursorX}
              y2="216"
              className="stroke-emerald-600/60 dark:stroke-emerald-400/60"
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <circle
              cx={cursorX}
              cy={cursorY}
              r="5.5"
              className="fill-emerald-600 stroke-white dark:fill-emerald-400 dark:stroke-slate-900"
              strokeWidth="2"
            />

            {[0, 20, 40, 60, 80, 100, 120].map((m, idx) => (
              <text
                key={m}
                x={52 + idx * 66}
                y="234"
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400"
              >
                {m} dk
              </text>
            ))}
          </svg>
        ) : (
          /* Hipotalamus - Hipofiz - Tiroid Negatif Geri Bildirim Devresi */
          <svg
            viewBox="0 0 480 250"
            role="img"
            aria-label={`Hipotalamus hipofiz tiroid ekseni, TSH yüzde ${thyroid.tshPct}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* 3 Kademe */}
            <rect
              x="160"
              y="18"
              width="160"
              height="40"
              rx="10"
              className="fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/60 dark:stroke-indigo-400"
              strokeWidth="1.5"
            />
            <text x="240" y="36" textAnchor="middle" className="fill-indigo-900 text-[10px] font-bold dark:fill-indigo-200">
              Hipotalamus
            </text>
            <text x="240" y="50" textAnchor="middle" className="fill-indigo-700 font-mono text-[9px] dark:fill-indigo-300">
              TRH Salınımı: %{thyroid.trhPct}
            </text>

            <rect
              x="160"
              y="100"
              width="160"
              height="40"
              rx="10"
              className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400"
              strokeWidth="1.5"
            />
            <text x="240" y="118" textAnchor="middle" className="fill-sky-900 text-[10px] font-bold dark:fill-sky-200">
              Ön Hipofiz Bezi
            </text>
            <text x="240" y="132" textAnchor="middle" className="fill-sky-700 font-mono text-[9px] dark:fill-sky-300">
              TSH Salınımı: %{thyroid.tshPct}
            </text>

            <rect
              x="160"
              y="184"
              width="160"
              height="42"
              rx="10"
              className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400"
              strokeWidth="1.5"
            />
            <text x="240" y="202" textAnchor="middle" className="fill-emerald-900 text-[10px] font-bold dark:fill-emerald-200">
              Tiroid Bezi
            </text>
            <text x="240" y="216" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] dark:fill-emerald-300">
              Tiroksin (T₄): %{thyroid.thyroxinePct}
            </text>

            {/* İleri Uyarı Okları */}
            <line x1="240" y1="58" x2="240" y2="98" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" />
            <line x1="240" y1="140" x2="240" y2="182" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />

            {/* Negatif Geri Bildirim Baskı Yolu (Sağda) */}
            <path
              d="M 320 205 L 404 205 L 404 38 L 324 38"
              fill="none"
              className="stroke-rose-600 dark:stroke-rose-400"
              strokeWidth={thyroid.thyroxinePct >= 70 ? 3 : 1.5}
              strokeDasharray="5 3"
            />
            <line
              x1="404"
              y1="120"
              x2="324"
              y2="120"
              className="stroke-rose-600 dark:stroke-rose-400"
              strokeWidth={thyroid.thyroxinePct >= 70 ? 2.5 : 1.25}
              strokeDasharray="4 3"
            />
            <text x="414" y="124" className="fill-rose-700 text-[9.5px] font-bold dark:fill-rose-300">
              − Baskı
            </text>
          </svg>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {activeTab === 'glikoz' ? 'Karaciğer & Pankreas Tepkisi: ' : 'Hormonal Geri Bildirim: '}
          </span>
          {activeTab === 'glikoz' ? glucose.liverAction : thyroid.feedbackNote}
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          {activeTab === 'glikoz' ? (
            <>
              <div>
                <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Metabolik Senaryo
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'ogun', label: 'Öğün Sonrası' },
                      { id: 'aclik', label: 'Uzun Açlık' },
                      { id: 'stres', label: 'Stres' },
                    ] as const
                  ).map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      data-testid={`scenario-${sc.id}`}
                      onClick={() => {
                        setScenario(sc.id);
                        setTimeMin(20);
                      }}
                      className={`rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        scenario === sc.id
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="glucose-time-slider"
                    className="font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Geçen Süre
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                    {timeMin} dk
                  </span>
                </div>
                <input
                  id="glucose-time-slider"
                  type="range"
                  min={0}
                  max={120}
                  step={5}
                  value={timeMin}
                  onChange={(e) => setTimeMin(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600 dark:accent-emerald-400"
                />
              </div>
            </>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <label
                  htmlFor="thyroxine-slider"
                  className="font-semibold text-slate-900 dark:text-slate-100"
                >
                  Kandaki Tiroksin (T₄) Düzeyi
                </label>
                <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                  %{thyroxinePct}
                </span>
              </div>
              <input
                id="thyroxine-slider"
                type="range"
                min={10}
                max={100}
                step={5}
                value={thyroxinePct}
                onChange={(e) => setThyroxinePct(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-600 dark:accent-emerald-400"
              />
            </div>
          )}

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
            {activeTab === 'glikoz' ? (
              <>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    İnsülin / Glukagon
                  </dt>
                  <dd className="mt-0.5 whitespace-nowrap font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                    %{glucose.insulinPct} / %{glucose.glucagonPct}
                  </dd>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    Adrenalin
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                    %{glucose.adrenalinePct}
                  </dd>
                </div>
              </>
            ) : (
              <>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    Hipofiz TSH
                  </dt>
                  <dd className="mt-0.5 font-mono text-base font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                    %{thyroid.tshPct}
                  </dd>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    Metabolizma
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {thyroid.metabolicRateLabel.split(' (')[0]}
                  </dd>
                </div>
              </>
            )}
          </dl>
        </div>

        <div
          data-testid="endocrine-mission-box"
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
                <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              )}
              <span>Keşif Görevi</span>
            </span>
            <span
              className={`text-xs font-semibold ${
                missionDone
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {missionDone
                ? 'Görev Tamamlandı'
                : `${Number(testedMeal) + Number(testedFasting) + Number(testedThyroidSuppression)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="font-semibold">Öğün Sonrası</strong> ve{' '}
            <strong className="font-semibold">Uzun Açlık</strong> senaryolarında insülin-glukagon
            zıtlığını görün; ardından <strong className="font-semibold">TSH – Tiroksin</strong>{' '}
            sekmesinde tiroksini <span className="font-mono">≥ %75</span> yaparak TSH baskılanmasını
            kanıtlayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT2K2EndokrinDengeComponent;

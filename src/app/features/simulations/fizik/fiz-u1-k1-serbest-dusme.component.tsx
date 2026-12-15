import {
  ArrowDown,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeFreeFallState,
  isFreeFallMissionComplete,
  PLANET_ENVS,
  type PlanetEnvId,
} from './fizik-u1-u2-math';

const PLANET_LIST: readonly PlanetEnvId[] = ['dunya', 'ay', 'mars'];

export function FizU1K1SerbestDusmeComponent() {
  const [heightM, setHeightM] = useState<number>(80);
  const [envId, setEnvId] = useState<PlanetEnvId>('dunya');
  const [isVacuum, setIsVacuum] = useState<boolean>(false);
  const [elapsedT, setElapsedT] = useState<number>(2.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const [observedAir, setObservedAir] = useState<boolean>(true);
  const [observedVacuum, setObservedVacuum] = useState<boolean>(false);
  const [observedOtherPlanet, setObservedOtherPlanet] = useState<boolean>(false);

  const state = useMemo(
    () => computeFreeFallState(heightM, envId, isVacuum, elapsedT),
    [heightM, envId, isVacuum, elapsedT],
  );

  useEffect(() => {
    if (!isVacuum) setObservedAir(true);
    if (isVacuum) setObservedVacuum(true);
    if (envId !== 'dunya') setObservedOtherPlanet(true);
  }, [isVacuum, envId]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const id = window.setInterval(() => {
      setElapsedT((prev) => {
        const next = prev + 0.08;
        if (next >= state.maxTimeS) {
          setIsPlaying(false);
          return state.maxTimeS;
        }
        return Number(next.toFixed(2));
      });
    }, 50);
    return () => window.clearInterval(id);
  }, [isPlaying, state.maxTimeS]);

  const missionDone = isFreeFallMissionComplete(
    observedAir,
    observedVacuum,
    observedOtherPlanet,
  );

  const handleReset = () => {
    setIsPlaying(false);
    setHeightM(80);
    setEnvId('dunya');
    setIsVacuum(false);
    setElapsedT(2.0);
    setObservedAir(true);
    setObservedVacuum(false);
    setObservedOtherPlanet(false);
  };

  // Chamber y coords: top h = heightM -> y=42, bottom h = 0 -> y=224
  const mapChamberY = (h: number) => 224 - (h / heightM) * 182;
  const ballY = mapChamberY(state.ballHeightAtT);
  const featherY = mapChamberY(state.featherHeightAtT);

  // v-t mini graph coords (x: 242..452, y: 204..44)
  const maxV = Math.max(20, state.ballImpactSpeedMs * 1.1);
  const mapGraphX = (t: number) => 248 + (t / Math.max(0.5, state.maxTimeS)) * 204;
  const mapGraphY = (v: number) => 204 - (v / maxV) * 154;

  const ballLinePoints = state.samples
    .map((s) => `${mapGraphX(s.t).toFixed(1)},${mapGraphY(s.ballV).toFixed(1)}`)
    .join(' ');
  const featherLinePoints = state.samples
    .map((s) => `${mapGraphX(s.t).toFixed(1)},${mapGraphY(s.featherV).toFixed(1)}`)
    .join(' ');

  return (
    <div
      data-testid="sim-fiz-serbest-dusme"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Vakum Odası + Canlı v-t Grafiği */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <ArrowDown className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>
              {isVacuum ? 'Vakum Tüpü (Hava Direnci = 0)' : 'Hava Dolu Tüp (Direnç Aktif)'}
            </span>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            g = {state.gravityMs2.toFixed(2)} m/s² · t = {elapsedT.toFixed(1)} s
          </span>
        </div>

        <svg
          viewBox="0 0 480 262"
          role="img"
          aria-label={`Serbest düşme vakum odası ve hız-zaman grafiği, ortam ${PLANET_ENVS[envId].label}, ${isVacuum ? 'vakum' : 'hava'}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Sol Panel: Vakum / Hava Düşme Odası */}
          <rect
            x="24"
            y="28"
            width="168"
            height="208"
            rx="12"
            className={
              isVacuum
                ? 'fill-indigo-50/60 stroke-indigo-400 dark:fill-indigo-950/40 dark:stroke-indigo-500'
                : 'fill-sky-50/70 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-500'
            }
            strokeWidth="1.75"
          />
          <text x="108" y="20" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            Düşme Tüpü (h = {heightM} m)
          </text>

          {/* Yükseklik çizgileri */}
          {[0, 0.5, 1].map((ratio) => {
            const y = 224 - ratio * 182;
            const hVal = Math.round(heightM * ratio);
            return (
              <g key={ratio}>
                <line
                  x1="34"
                  y1={y}
                  x2="182"
                  y2={y}
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text x="36" y={y - 3} className="fill-slate-400 font-mono text-[8px]">
                  {hVal}m
                </text>
              </g>
            );
          })}

          {/* Metal Küre */}
          <circle
            cx="84"
            cy={ballY}
            r="11"
            className="fill-indigo-600 stroke-indigo-900 dark:fill-indigo-400 dark:stroke-indigo-200"
            strokeWidth="1.5"
          />
          <text
            x="84"
            y={Math.min(230, ballY + 22)}
            textAnchor="middle"
            className="fill-indigo-700 text-[8.5px] font-semibold dark:fill-indigo-300"
          >
            Küre
          </text>

          {/* Kuş Tüyü */}
          <g transform={`translate(142, ${featherY})`}>
            <path
              d="M -11 5 Q 0 -10 12 -4 Q 4 5 -11 5 Z"
              className="fill-amber-400 stroke-amber-700 dark:fill-amber-300 dark:stroke-amber-600"
              strokeWidth="1.25"
            />
            <line
              x1="-12"
              y1="6"
              x2="9"
              y2="-3"
              className="stroke-amber-800 dark:stroke-amber-200"
              strokeWidth="1"
            />
          </g>
          <text
            x="142"
            y={Math.min(230, featherY + 22)}
            textAnchor="middle"
            className="fill-amber-700 text-[8.5px] font-semibold dark:fill-amber-300"
          >
            Tüy
          </text>

          {/* Zemin */}
          <line
            x1="28"
            y1="234"
            x2="188"
            y2="234"
            className="stroke-slate-500 dark:stroke-slate-400"
            strokeWidth="2.5"
          />

          {/* Sağ Panel: Canlı Hız-Zaman (v-t) Grafiği */}
          <text x="350" y="26" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            Canlı Hız – Zaman (v–t) Grafiği
          </text>
          <line x1="248" y1="44" x2="248" y2="204" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.25" />
          <line x1="248" y1="204" x2="454" y2="204" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.25" />
          <text x="242" y="50" textAnchor="end" className="fill-slate-500 font-mono text-[8.5px]">
            v(m/s)
          </text>
          <text x="454" y="218" textAnchor="end" className="fill-slate-500 font-mono text-[8.5px]">
            t (s)
          </text>

          {/* Kuş Tüyü Eğrisi */}
          <polyline
            fill="none"
            points={featherLinePoints}
            className="stroke-amber-500 dark:stroke-amber-400"
            strokeWidth="2.25"
            strokeDasharray={isVacuum ? '5 3' : undefined}
          />
          {/* Metal Küre Eğrisi */}
          <polyline
            fill="none"
            points={ballLinePoints}
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth="2.5"
          />

          {/* Anlık t işaretçisi */}
          <line
            x1={mapGraphX(Math.min(elapsedT, state.maxTimeS))}
            y1="44"
            x2={mapGraphX(Math.min(elapsedT, state.maxTimeS))}
            y2="204"
            className="stroke-slate-400/70"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle
            cx={mapGraphX(Math.min(elapsedT, state.maxTimeS))}
            cy={mapGraphY(state.ballSpeedAtT)}
            r="4"
            className="fill-indigo-600 dark:fill-indigo-400"
          />
          <circle
            cx={mapGraphX(Math.min(elapsedT, state.maxTimeS))}
            cy={mapGraphY(state.featherSpeedAtT)}
            r="4"
            className="fill-amber-500 dark:fill-amber-400"
          />

          {/* Grafik Lejantı */}
          <line x1="258" y1="238" x2="278" y2="238" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" />
          <text x="283" y="241" className="fill-slate-700 text-[9px] dark:fill-slate-300">
            Metal Küre
          </text>
          <line x1="358" y1="238" x2="378" y2="238" className="stroke-amber-500 dark:stroke-amber-400" strokeWidth="2.25" strokeDasharray={isVacuum ? '4 2' : undefined} />
          <text x="383" y="241" className="fill-slate-700 text-[9px] dark:fill-slate-300">
            Kuş Tüyü
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Gözlem: </span>
          {isVacuum
            ? 'Vakum ortamında hava direnci olmadığı için kütle ve şekilden bağımsız olarak küre ve tüy aynı g ivmesiyle düşer ve yere aynı anda çarpar.'
            : 'Hava ortamında tüyün yüzey alanı/kütle oranı büyük olduğundan hava direnci tüyü hızla yavaşlatır; küre çok daha önce yere ulaşır.'}
        </div>
      </div>

      {/* Sağ Bölge: Kontroller ve Telemetri */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          {/* Vakum / Hava Anahtarı */}
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Ortam Koşulu
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                data-testid="mode-air-btn"
                onClick={() => setIsVacuum(false)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  !isVacuum
                    ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Hava Ortamı
              </button>
              <button
                type="button"
                data-testid="mode-vacuum-btn"
                onClick={() => setIsVacuum(true)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isVacuum
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Vakum Odası
              </button>
            </div>
          </div>

          {/* Gezegen Seçici */}
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Yer Çekimi Ortamı (g)
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {PLANET_LIST.map((pid) => {
                const p = PLANET_ENVS[pid];
                return (
                  <button
                    key={pid}
                    type="button"
                    data-testid={`planet-${pid}`}
                    onClick={() => setEnvId(pid)}
                    className={`rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      envId === pid
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {p.label} ({p.gravityMs2})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Yükseklik & Zaman Sürgüleri */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="freefall-h-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Bırakma Yüksekliği (h)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {heightM} m
              </span>
            </div>
            <input
              id="freefall-h-slider"
              type="range"
              min={20}
              max={120}
              step={10}
              value={heightM}
              onChange={(e) => setHeightM(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="freefall-t-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Anlık Zaman (t)
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                {elapsedT.toFixed(1)} s
              </span>
            </div>
            <input
              id="freefall-t-slider"
              type="range"
              min={0}
              max={state.maxTimeS}
              step={0.1}
              value={Math.min(elapsedT, state.maxTimeS)}
              onChange={(e) => {
                setIsPlaying(false);
                setElapsedT(Number(e.target.value));
              }}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="freefall-play-btn"
              onClick={() => {
                if (!isPlaying && elapsedT >= state.maxTimeS - 0.05) setElapsedT(0);
                setIsPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{isPlaying ? 'Duraklat' : 'Düşüşü Oynat'}</span>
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
                Uçuş Süresi (Küre / Tüy)
              </dt>
              <dd
                data-testid="freefall-times"
                className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-indigo-700 sm:text-sm dark:text-indigo-300"
              >
                {state.ballFlightTimeS} s / {state.featherFlightTimeS} s
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Yere Çarpma Hızı (Küre)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {state.ballImpactSpeedMs} m/s
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="freefall-mission-box"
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
                : `${Number(observedAir) + Number(observedVacuum) + Number(observedOtherPlanet)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce <strong className="font-semibold">Hava</strong> ve{' '}
            <strong className="font-semibold">Vakum Odası</strong> koşullarını karşılaştırın;
            ardından <strong className="font-semibold">Ay</strong> veya{' '}
            <strong className="font-semibold">Mars</strong> ortamına geçerek düşme süresini
            gözlemleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU1K1SerbestDusmeComponent;

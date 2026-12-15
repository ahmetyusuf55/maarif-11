import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export type LazySimulationComponent = LazyExoticComponent<ComponentType>;

export const SIMULATION_REGISTRY: Record<string, LazySimulationComponent | undefined> = {
  // Matematik Tema 1: İstatistiksel Araştırma Süreci (Paket 1)
  'sim-mat-serpme-korelasyon': lazy(
    () => import('./matematik/mat-t1-k1-serpme-korelasyon.component'),
  ),
  'sim-mat-grafik-dedektifi': lazy(
    () => import('./matematik/mat-t1-k2-yaniltici-grafik.component'),
  ),
  // Matematik Tema 2: Geometri (Paket 2)
  'sim-mat-dortgen-ispat': lazy(
    () => import('./matematik/mat-t2-k1-dortgen-alan.component'),
  ),
  'sim-mat-ozel-dortgen-agaci': lazy(
    () => import('./matematik/mat-t2-k2-ozel-dortgen-agaci.component'),
  ),
  'sim-mat-cokgen-ucgenleme': lazy(
    () => import('./matematik/mat-t2-k3-cokgen-ucgenleme.component'),
  ),
  // Matematik Tema 3: Trigonometri (Paket 3)
  'sim-mat-birim-cember-dalga': lazy(
    () => import('./matematik/mat-t3-k1-birim-cember-dalga.component'),
  ),
  'sim-mat-trigo-denklem': lazy(
    () => import('./matematik/mat-t3-k2-trigo-denklem.component'),
  ),
  'demo-trigo-circle': lazy(() => import('./demo-trigo-circle.component')),
  // Matematik Tema 4: Üstel ve Logaritmik Fonksiyonlar (Paket 4)
  'sim-mat-ustel-lab': lazy(
    () => import('./matematik/mat-t4-k1-ustel-lab.component'),
  ),
  'sim-mat-ustel-log-ayna': lazy(
    () => import('./matematik/mat-t4-k2-ustel-log-ayna.component'),
  ),
  'sim-mat-log-esitsizlik': lazy(
    () => import('./matematik/mat-t4-k3-log-esitsizlik.component'),
  ),
  // Matematik Tema 5: Bileşke ve Dört İşlem (Paket 5)
  'sim-mat-bileske-makinesi': lazy(
    () => import('./matematik/mat-t5-k1-bileske-makinesi.component'),
  ),
  'sim-mat-fonksiyon-dort-islem': lazy(
    () => import('./matematik/mat-t5-k2-fonksiyon-dort-islem.component'),
  ),
  // Fizik Ünite 1: Kuvvet ve Hareket (Paket 6)
  'sim-fiz-serbest-dusme': lazy(
    () => import('./fizik/fiz-u1-k1-serbest-dusme.component'),
  ),
  'sim-fiz-iki-boyut-hareket': lazy(
    () => import('./fizik/fiz-u1-k2-iki-boyut-hareket.component'),
  ),
  'sim-fiz-newton-scd': lazy(
    () => import('./fizik/fiz-u1-k3-newton-scd.component'),
  ),
  // Fizik Ünite 1: Kuvvet ve Hareket (Paket 7)
  'sim-fiz-surtunme': lazy(
    () => import('./fizik/fiz-u1-k4-surtunme.component'),
  ),
  'sim-fiz-limit-hiz': lazy(
    () => import('./fizik/fiz-u1-k5-limit-hiz.component'),
  ),
  'sim-fiz-cembersel': lazy(
    () => import('./fizik/fiz-u1-k6-cembersel.component'),
  ),
  // Fizik Ünite 2: Elektrik ve Manyetizma (Paket 8)
  'sim-fiz-elektrik-alan-faraday': lazy(
    () => import('./fizik/fiz-u2-k1-elektrik-alan-faraday.component'),
  ),
  'sim-fiz-manyetik-motor': lazy(
    () => import('./fizik/fiz-u2-k2-manyetik-motor.component'),
  ),
  // Fizik Ünite 2: Elektrik ve Manyetizma (Paket 9)
  'sim-fiz-induksiyon-ac': lazy(
    () => import('./fizik/fiz-u2-k3-induksiyon-ac.component'),
  ),
  'sim-fiz-transformator': lazy(
    () => import('./fizik/fiz-u2-k4-transformator.component'),
  ),
  // Fizik Ünite 3: Optik (Paket 10)
  'sim-fiz-aydinlanma': lazy(
    () => import('./fizik/fiz-u3-k1-aydinlanma.component'),
  ),
  'sim-fiz-aynalar': lazy(
    () => import('./fizik/fiz-u3-k2-aynalar.component'),
  ),
  // Fizik Ünite 3: Optik (Paket 11)
  'sim-fiz-kirilma-fiber': lazy(
    () => import('./fizik/fiz-u3-k3-kirilma-fiber.component'),
  ),
  'sim-fiz-prizma-mercek': lazy(
    () => import('./fizik/fiz-u3-k4-prizma-mercek.component'),
  ),
  // Kimya Tema 1: Etkileşim (Paket 12 & 13)
  'sim-kim-kalorimetre': lazy(
    () => import('./kimya/kim-t1-k1-kalorimetre.component'),
  ),
  'sim-kim-bag-entalpi': lazy(
    () => import('./kimya/kim-t1-k2-bag-entalpi.component'),
  ),
  'sim-kim-carpisma-hiz': lazy(
    () => import('./kimya/kim-t1-k3-carpisma-odasi.component'),
  ),
  'sim-kim-hiz-faktor-deney': lazy(
    () => import('./kimya/kim-t1-k4-katalizor-hiz.component'),
  ),
  // Kimya Tema 2: Çeşitlilik & Denge (Paket 14 & 15)
  'sim-kim-dinamik-denge': lazy(
    () => import('./kimya/kim-t2-k1-dinamik-denge.component'),
  ),
  'sim-kim-le-chatelier': lazy(
    () => import('./kimya/kim-t2-k2-le-chatelier.component'),
  ),
  'sim-kim-asit-baz-ph': lazy(
    () => import('./kimya/kim-t2-k3-asit-baz-ph.component'),
  ),
  'sim-kim-titrasyon': lazy(
    () => import('./kimya/kim-t2-k4-titrasyon.component'),
  ),
  'sim-kim-kcc-ortak-iyon': lazy(
    () => import('./kimya/kim-t2-k5-kcc-ortak-iyon.component'),
  ),
  // Kimya Tema 3: Sürdürülebilirlik (Paket 16)
  'sim-kim-yesil-hidrojen': lazy(
    () => import('./kimya/kim-t3-k1-yesil-hidrojen.component'),
  ),
  'sim-kim-nano-olcek': lazy(
    () => import('./kimya/kim-t3-k2-nano-olcek.component'),
  ),
  'sim-kim-mikroplastik-dongu': lazy(
    () => import('./kimya/kim-t3-k3-mikroplastik.component'),
  ),
  // Biyoloji Tema 1: Tepki (Paket 17)
  'sim-biyo-bitki-tropizma': lazy(
    () => import('./biyoloji/biyo-t1-k1-bitki-tropizma.component'),
  ),
  'sim-biyo-noron-duyu': lazy(
    () => import('./biyoloji/biyo-t1-k2-noron-duyu.component'),
  ),
  'sim-biyo-refleks-yayi': lazy(
    () => import('./biyoloji/biyo-t1-k3-refleks-yayi.component'),
  ),
  // Biyoloji Tema 1: Tepki (Paket 18)
  'sim-biyo-sarkomer-eklem': lazy(
    () => import('./biyoloji/biyo-t1-k4-sarkomer-eklem.component'),
  ),
  'sim-biyo-bagisiklik-alerji': lazy(
    () => import('./biyoloji/biyo-t1-k5-bagisiklik-alerji.component'),
  ),
  // Biyoloji Tema 2: Homeostazi (Paket 19)
  'sim-biyo-termostat-feedback': lazy(
    () => import('./biyoloji/biyo-t2-k1-termostat-feedback.component'),
  ),
  'sim-biyo-endokrin-denge': lazy(
    () => import('./biyoloji/biyo-t2-k2-endokrin-denge.component'),
  ),
  'sim-biyo-dolasim-starling': lazy(
    () => import('./biyoloji/biyo-t2-k3-dolasim-starling.component'),
  ),
  // Biyoloji Tema 2: Homeostazi (Paket 20)
  'sim-biyo-solunum-ph': lazy(
    () => import('./biyoloji/biyo-t2-k4-solunum-ph.component'),
  ),
  'sim-biyo-nefron-denge': lazy(
    () => import('./biyoloji/biyo-t2-k5-nefron-denge.component'),
  ),
  'sim-biyo-sistem-orkestrasi': lazy(
    () => import('./biyoloji/biyo-t2-k6-sistem-orkestrasi.component'),
  ),
};

export function hasRegisteredSimulation(simulationId: string): boolean {
  return Object.prototype.hasOwnProperty.call(SIMULATION_REGISTRY, simulationId);
}

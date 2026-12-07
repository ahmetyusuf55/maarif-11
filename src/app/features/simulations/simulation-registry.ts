import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export type LazySimulationComponent = LazyExoticComponent<ComponentType>;

export const SIMULATION_REGISTRY: Record<string, LazySimulationComponent | undefined> = {
  'sim-mat-birim-cember-dalga': lazy(() => import('./demo-trigo-circle.component')),
  'demo-trigo-circle': lazy(() => import('./demo-trigo-circle.component')),
};

export function hasRegisteredSimulation(simulationId: string): boolean {
  return Object.prototype.hasOwnProperty.call(SIMULATION_REGISTRY, simulationId);
}

import { useSyncExternalStore } from 'react';

type Listener = () => void;

export interface ReadonlySignal<T> {
  (): T;
  subscribe: (listener: Listener) => () => void;
}

export interface WritableSignal<T> extends ReadonlySignal<T> {
  set: (nextValue: T) => void;
  update: (updater: (currentValue: T) => T) => void;
}

export function signal<T>(initialValue: T): WritableSignal<T> {
  let value = initialValue;
  const listeners = new Set<Listener>();

  const read = (() => value) as WritableSignal<T>;

  read.subscribe = (listener: Listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  read.set = (nextValue: T) => {
    if (Object.is(value, nextValue)) {
      return;
    }
    value = nextValue;
    listeners.forEach((listener) => listener());
  };

  read.update = (updater: (currentValue: T) => T) => {
    read.set(updater(value));
  };

  return read;
}

export function computed<T>(
  computeFn: () => T,
  dependencies: ReadonlySignal<unknown>[]
): ReadonlySignal<T> {
  let cachedValue = computeFn();
  const listeners = new Set<Listener>();
  let unsubscribers: Array<() => void> = [];

  const recompute = () => {
    const nextValue = computeFn();
    if (!Object.is(cachedValue, nextValue)) {
      cachedValue = nextValue;
      listeners.forEach((listener) => listener());
    }
  };

  const ensureSubscriptions = () => {
    if (unsubscribers.length === 0) {
      unsubscribers = dependencies.map((dep) => dep.subscribe(recompute));
    }
  };

  const read = (() => {
    cachedValue = computeFn();
    return cachedValue;
  }) as ReadonlySignal<T>;

  read.subscribe = (listener: Listener) => {
    ensureSubscriptions();
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) {
        unsubscribers.forEach((unsub) => unsub());
        unsubscribers = [];
      }
    };
  };

  return read;
}

export function useSignal<T>(sig: ReadonlySignal<T>): T {
  return useSyncExternalStore(sig.subscribe, sig, sig);
}

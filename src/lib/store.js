// Remembers the person's answers, product swaps and daily ticks. Everything stays on the phone.
// Photos are never saved here.
import { createContext, createElement, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { buildRoutine } from '../engine/routine.js';

const KEY = 'skin-steps-v1';
const EMPTY = { profile: null, swaps: {}, startedOn: null, done: {} };
const Store = createContext(null);

// The phone's own date, not UTC
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function StoreProvider({ children }) {
  const [state, setState] = useState(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then(s => { if (s) setState({ ...EMPTY, ...JSON.parse(s) }); }).catch(() => {}).finally(() => setReady(true));
  }, []);
  useEffect(() => { if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {}); }, [state, ready]);

  const value = useMemo(() => {
    const routine = state.profile ? buildRoutine(state.profile, state.swaps) : null;
    const day = today();
    const week = state.startedOn ? Math.floor((new Date(day) - new Date(state.startedOn)) / (7 * 864e5)) + 1 : 1;
    return {
      ready, ...state, routine, week, doneToday: state.done[day] || [],
      saveProfile: profile => setState(s => ({ ...s, profile, swaps: {}, startedOn: day, done: {} })),
      setCountry: country => setState(s => ({ ...s, swaps: {}, profile: { ...s.profile, country } })),
      clearFlags: () => setState(s => ({ ...s, profile: { ...s.profile, flags: [] } })),
      swap: (stepKey, productId) => setState(s => ({ ...s, swaps: { ...s.swaps, [stepKey]: productId } })),
      toggleDone: id => setState(s => {
        const now = s.done[day] || [];
        return { ...s, done: { [day]: now.includes(id) ? now.filter(x => x !== id) : [...now, id] } };
      }),
      reset: () => setState(EMPTY),
    };
  }, [state, ready]);
  return createElement(Store.Provider, { value }, children);
}
export const useStore = () => useContext(Store);

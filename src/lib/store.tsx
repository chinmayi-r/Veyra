"use client";

/**
 * ────────────────────────────────────────────────────────────────────────────
 *  DEMO STORE — cross-cutting client state shared by every page.
 * ────────────────────────────────────────────────────────────────────────────
 *
 *  Holds the things that must persist *across* the two demo flows:
 *    • the contractor's learning profile (the "secret sauce" state),
 *    • the activity / debug feed,
 *    • leads + dashboard stats.
 *
 *  Per-flow interaction state (loading spinners, the estimate currently being
 *  edited, etc.) stays local to each page — only durable, shared facts live here.
 *
 *  State is optionally mirrored to localStorage so a demo survives a refresh,
 *  with a one-click reset for a clean run. Toggle via config.features.
 */

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { config } from "@/lib/config";
import { debug } from "@/lib/debug";
import { now, uid } from "@/lib/utils";
import { emptyProfile } from "@/lib/services/mock/learning";
import {
  seedDashboardStats,
  seedLeads,
} from "@/data/seed";
import type {
  ActivityEvent,
  DashboardStats,
  Lead,
  LearningProfile,
} from "@/types";

const STORAGE_KEY = "contractor-copilot/demo-state/v1";

interface DemoState {
  leads: Lead[];
  dashboardStats: DashboardStats;
  learningProfile: LearningProfile;
  activity: ActivityEvent[];
}

function initialState(): DemoState {
  return {
    leads: seedLeads,
    dashboardStats: seedDashboardStats,
    learningProfile: emptyProfile(),
    activity: [],
  };
}

type Action =
  | { type: "ADD_ACTIVITY"; event: Omit<ActivityEvent, "id" | "createdAt"> }
  | { type: "SET_PROFILE"; profile: LearningProfile }
  | { type: "PATCH_STATS"; patch: Partial<DashboardStats> }
  | { type: "HYDRATE"; state: DemoState }
  | { type: "RESET" };

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "ADD_ACTIVITY":
      return {
        ...state,
        activity: [
          { ...action.event, id: uid("evt"), createdAt: now() },
          ...state.activity,
        ].slice(0, 50), // keep the feed bounded
      };
    case "SET_PROFILE":
      return { ...state, learningProfile: action.profile };
    case "PATCH_STATS":
      return {
        ...state,
        dashboardStats: { ...state.dashboardStats, ...action.patch },
      };
    case "HYDRATE":
      return action.state;
    case "RESET":
      return initialState();
    default:
      return state;
  }
}

interface DemoContextValue extends DemoState {
  addActivity: (event: Omit<ActivityEvent, "id" | "createdAt">) => void;
  setProfile: (profile: LearningProfile) => void;
  patchStats: (patch: Partial<DashboardStats>) => void;
  reset: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  // Hydrate from localStorage once on mount (client only).
  useEffect(() => {
    if (!config.features.persistToLocalStorage) return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        dispatch({ type: "HYDRATE", state: JSON.parse(raw) as DemoState });
        debug.log("hydrated demo state from localStorage");
      }
    } catch (err) {
      debug.warn("failed to hydrate demo state", err);
    }
  }, []);

  // Persist on every change.
  useEffect(() => {
    if (!config.features.persistToLocalStorage) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      debug.warn("failed to persist demo state", err);
    }
  }, [state]);

  const value = useMemo<DemoContextValue>(
    () => ({
      ...state,
      addActivity: (event) => dispatch({ type: "ADD_ACTIVITY", event }),
      setProfile: (profile) => dispatch({ type: "SET_PROFILE", profile }),
      patchStats: (patch) => dispatch({ type: "PATCH_STATS", patch }),
      reset: () => {
        dispatch({ type: "RESET" });
        debug.log("demo state reset");
      },
    }),
    [state],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

/** Access the demo store. Throws if used outside <DemoProvider>. */
export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within <DemoProvider>");
  return ctx;
}

import { DIMENSIONS, ENDINGS, ERAS, EVENTS, RELICS } from '../data/shijiData';
import type {
  DimensionKey,
  Ending,
  EraId,
  EraMeta,
  HistoricalEvent,
  JourneyState,
  PersistentArchive,
  Relic,
  Stats,
} from '../types/game';

export const INITIAL_STATS: Stats = {
  livelihood: 50,
  order: 50,
  martial: 50,
  spirit: 50,
};

const ACTIVE_RUN_STORAGE_KEY = 'shiji_journey_active_run_v1';
const ARCHIVE_STORAGE_KEY = 'shiji_journey_archive_v1';

export type ImpactMagnitude = 'none' | 'small' | 'large';

export function clampStat(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function createInitialJourneyState(startTraveling = false): JourneyState {
  return {
    phase: startTraveling ? 'traveling' : 'title',
    stats: { ...INITIAL_STATS },
    currentIndex: 0,
    relicIds: [],
    chronicle: [],
    pendingOutcome: null,
    endingId: null,
    stepsTaken: 0,
  };
}

export function getCurrentEvent(state: JourneyState): HistoricalEvent {
  return EVENTS[Math.min(state.currentIndex, EVENTS.length - 1)];
}

export function getEraById(eraId: EraId): EraMeta {
  return ERAS.find((e) => e.id === eraId) ?? ERAS[0];
}

export function getRelicById(relicId: string): Relic | undefined {
  return RELICS.find((r) => r.id === relicId);
}

export function getEndingById(endingId: string): Ending {
  return ENDINGS.find((e) => e.id === endingId) ?? ENDINGS[0];
}

export function previewChoiceImpacts(
  event: HistoricalEvent,
  side: 'left' | 'right',
  relicIds: string[]
): Record<DimensionKey, ImpactMagnitude> {
  const choice = side === 'left' ? event.leftChoice : event.rightChoice;
  const hasEcho =
    choice.echoBonus !== undefined && relicIds.includes(choice.echoBonus.relicId);

  const result: Record<DimensionKey, ImpactMagnitude> = {
    livelihood: 'none',
    order: 'none',
    martial: 'none',
    spirit: 'none',
  };

  for (const dim of DIMENSIONS) {
    const base = choice.effects[dim.key] ?? 0;
    const bonus = hasEcho ? (choice.echoBonus?.extraEffects[dim.key] ?? 0) : 0;
    const absTotal = Math.abs(base + bonus);
    if (absTotal === 0) {
      result[dim.key] = 'none';
    } else if (absTotal <= 7) {
      result[dim.key] = 'small';
    } else {
      result[dim.key] = 'large';
    }
  }

  return result;
}

export function makeChoice(
  state: JourneyState,
  side: 'left' | 'right'
): JourneyState {
  if (state.phase !== 'traveling') {
    return state;
  }

  const event = EVENTS[state.currentIndex];
  if (!event) {
    return state;
  }

  const choice = side === 'left' ? event.leftChoice : event.rightChoice;
  const hasEcho =
    choice.echoBonus !== undefined &&
    state.relicIds.includes(choice.echoBonus.relicId);

  const nextStats: Stats = { ...state.stats };
  const combinedDeltas: Partial<Stats> = {};

  for (const dim of DIMENSIONS) {
    const delta =
      (choice.effects[dim.key] ?? 0) +
      (hasEcho ? (choice.echoBonus?.extraEffects[dim.key] ?? 0) : 0);
    if (delta !== 0) {
      combinedDeltas[dim.key] = delta;
      nextStats[dim.key] = clampStat(state.stats[dim.key] + delta);
    }
  }

  const nextRelicIds = [...state.relicIds];
  let gainedRelic: Relic | undefined;
  if (choice.grantRelicId && !nextRelicIds.includes(choice.grantRelicId)) {
    nextRelicIds.push(choice.grantRelicId);
    gainedRelic = getRelicById(choice.grantRelicId);
  }

  const echoRelic = hasEcho && choice.echoBonus
    ? getRelicById(choice.echoBonus.relicId)
    : undefined;

  const entry = {
    eventId: event.id,
    eraId: event.eraId,
    yearLabel: event.yearLabel,
    eventTitle: event.title,
    shijiSource: event.shijiSource,
    choiceSide: side,
    choiceLabel: choice.label,
    outcomeText: choice.outcomeText,
    echoText: hasEcho ? choice.echoBonus?.extraText : undefined,
    relicGainedId: gainedRelic?.id,
    deltas: combinedDeltas,
  };

  return {
    ...state,
    phase: 'outcome',
    stats: nextStats,
    relicIds: nextRelicIds,
    chronicle: [...state.chronicle, entry],
    stepsTaken: state.stepsTaken + 1,
    pendingOutcome: {
      choiceSide: side,
      choiceLabel: choice.label,
      stance: choice.stance,
      outcomeText: choice.outcomeText,
      echoText: hasEcho ? choice.echoBonus?.extraText : undefined,
      echoRelicName: echoRelic?.name,
      relicGained: gainedRelic,
      deltas: combinedDeltas,
    },
  };
}

export function checkImbalanceEndingId(stats: Stats): string | null {
  const orderedKeys: DimensionKey[] = ['livelihood', 'order', 'martial', 'spirit'];
  for (const key of orderedKeys) {
    if (stats[key] <= 0) {
      return `end_${key}_low`;
    }
    if (stats[key] >= 100) {
      return `end_${key}_high`;
    }
  }
  return null;
}

export function evaluateCompletionEndingId(
  stats: Stats,
  relicIds: string[]
): string {
  const balanced =
    stats.livelihood >= 22 &&
    stats.livelihood <= 88 &&
    stats.order >= 22 &&
    stats.order <= 88 &&
    stats.martial >= 18 &&
    stats.martial <= 88 &&
    stats.spirit >= 55;

  if (relicIds.length >= 5 && balanced) {
    return 'end_grand_historian';
  }

  if (stats.livelihood >= stats.order && stats.livelihood >= stats.martial) {
    return 'end_peoples_epic';
  }

  if (stats.order >= stats.livelihood && stats.order >= stats.martial) {
    return 'end_rites_mirror';
  }

  return 'end_iron_chronicle';
}

export function continueJourney(state: JourneyState): JourneyState {
  if (state.phase !== 'outcome') {
    return state;
  }

  const nextIndex = state.currentIndex + 1;
  if (nextIndex >= EVENTS.length) {
    const orderedKeys: DimensionKey[] = [
      'livelihood',
      'order',
      'martial',
      'spirit',
    ];
    const collapsedKey = orderedKeys.find((k) => state.stats[k] <= 0);
    const endingId = collapsedKey
      ? `end_${collapsedKey}_low`
      : evaluateCompletionEndingId(state.stats, state.relicIds);
    return {
      ...state,
      phase: 'ending',
      pendingOutcome: null,
      endingId,
    };
  }

  const imbalanceId = checkImbalanceEndingId(state.stats);
  if (imbalanceId) {
    return {
      ...state,
      phase: 'ending',
      pendingOutcome: null,
      endingId: imbalanceId,
    };
  }

  const prevEra = EVENTS[state.currentIndex].eraId;
  const nextEra = EVENTS[nextIndex].eraId;

  return {
    ...state,
    currentIndex: nextIndex,
    pendingOutcome: null,
    phase: nextEra !== prevEra ? 'era_transition' : 'traveling',
  };
}

export function enterCurrentEra(state: JourneyState): JourneyState {
  if (state.phase !== 'era_transition') {
    return state;
  }
  return {
    ...state,
    phase: 'traveling',
  };
}

export function loadArchive(): PersistentArchive {
  try {
    const raw = localStorage.getItem(ARCHIVE_STORAGE_KEY);
    if (!raw) {
      return {
        unlockedEndingIds: [],
        discoveredRelicIds: [],
        completedJourneys: 0,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistentArchive>;
    return {
      unlockedEndingIds: Array.isArray(parsed.unlockedEndingIds)
        ? parsed.unlockedEndingIds
        : [],
      discoveredRelicIds: Array.isArray(parsed.discoveredRelicIds)
        ? parsed.discoveredRelicIds
        : [],
      completedJourneys:
        typeof parsed.completedJourneys === 'number'
          ? parsed.completedJourneys
          : 0,
    };
  } catch {
    return {
      unlockedEndingIds: [],
      discoveredRelicIds: [],
      completedJourneys: 0,
    };
  }
}

export function recordJourneyArchive(
  current: PersistentArchive,
  state: JourneyState
): PersistentArchive {
  const unlockedEndingIds = new Set(current.unlockedEndingIds);
  if (state.endingId) {
    unlockedEndingIds.add(state.endingId);
  }
  const discoveredRelicIds = new Set([
    ...current.discoveredRelicIds,
    ...state.relicIds,
  ]);
  const updated: PersistentArchive = {
    unlockedEndingIds: Array.from(unlockedEndingIds),
    discoveredRelicIds: Array.from(discoveredRelicIds),
    completedJourneys:
      state.phase === 'ending'
        ? current.completedJourneys + 1
        : current.completedJourneys,
  };

  try {
    localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors in restricted environments
  }

  return updated;
}

export function saveActiveJourney(state: JourneyState): void {
  try {
    if (state.phase === 'title' || state.phase === 'ending') {
      localStorage.removeItem(ACTIVE_RUN_STORAGE_KEY);
      return;
    }
    localStorage.setItem(ACTIVE_RUN_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function loadActiveJourney(): JourneyState | null {
  try {
    const raw = localStorage.getItem(ACTIVE_RUN_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as JourneyState;
    if (
      parsed &&
      typeof parsed.currentIndex === 'number' &&
      parsed.currentIndex >= 0 &&
      parsed.currentIndex < EVENTS.length &&
      parsed.stats
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

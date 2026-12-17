export type DimensionKey = 'livelihood' | 'order' | 'martial' | 'spirit';

export type Stats = Record<DimensionKey, number>;

export type EraId =
  | 'five_emperors'
  | 'xia_shang'
  | 'zhou'
  | 'spring_autumn'
  | 'warring_states'
  | 'qin_chu'
  | 'han_shiji';

export interface DimensionMeta {
  key: DimensionKey;
  label: string;
  shortDesc: string;
  lowWarn: string;
  highWarn: string;
}

export type ParticleMode =
  | 'embers_dawn'
  | 'bronze_sparks'
  | 'jade_motes'
  | 'rain_leaves'
  | 'reed_frost'
  | 'storm_fire'
  | 'star_lanterns';

export interface EraMeta {
  id: EraId;
  scrollNumber: string;
  title: string;
  shijiSection: string;
  periodLabel: string;
  summary: string;
  accentHex: string;
  themeLabel: string;
  bannerImage: string;
  particleMode: ParticleMode;
}

export interface Relic {
  id: string;
  name: string;
  eraId: EraId;
  shijiSource: string;
  description: string;
  symbol: string;
}

export interface EchoBonus {
  relicId: string;
  extraText: string;
  extraEffects: Partial<Stats>;
}

export interface EventChoice {
  label: string;
  stance: string;
  effects: Partial<Stats>;
  outcomeText: string;
  grantRelicId?: string;
  echoBonus?: EchoBonus;
}

export interface HistoricalEvent {
  id: string;
  eraId: EraId;
  yearLabel: string;
  location: string;
  witnessRole: string;
  title: string;
  shijiSource: string;
  shijiQuote: string;
  narrative: string;
  leftChoice: EventChoice;
  rightChoice: EventChoice;
}

export interface Ending {
  id: string;
  type: 'complete' | 'imbalance';
  dimension?: DimensionKey;
  direction?: 'low' | 'high';
  title: string;
  subtitle: string;
  taishigongComment: string;
  epilogue: string;
}

export interface ChronicleEntry {
  eventId: string;
  eraId: EraId;
  yearLabel: string;
  eventTitle: string;
  shijiSource: string;
  choiceSide: 'left' | 'right';
  choiceLabel: string;
  outcomeText: string;
  echoText?: string;
  relicGainedId?: string;
  deltas: Partial<Stats>;
}

export interface PendingOutcome {
  choiceSide: 'left' | 'right';
  choiceLabel: string;
  stance: string;
  outcomeText: string;
  echoText?: string;
  echoRelicName?: string;
  relicGained?: Relic;
  deltas: Partial<Stats>;
}

export interface JourneyState {
  phase: 'title' | 'traveling' | 'outcome' | 'era_transition' | 'ending';
  stats: Stats;
  currentIndex: number;
  relicIds: string[];
  chronicle: ChronicleEntry[];
  pendingOutcome: PendingOutcome | null;
  endingId: string | null;
  stepsTaken: number;
}

export interface PersistentArchive {
  unlockedEndingIds: string[];
  discoveredRelicIds: string[];
  completedJourneys: number;
}

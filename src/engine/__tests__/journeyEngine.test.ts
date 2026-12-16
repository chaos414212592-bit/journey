import { describe, expect, it } from 'vitest';
import { ENDINGS, ERAS, EVENTS, RELICS } from '../../data/shijiData';
import {
  checkImbalanceEndingId,
  continueJourney,
  createInitialJourneyState,
  enterCurrentEra,
  evaluateCompletionEndingId,
  makeChoice,
  previewChoiceImpacts,
} from '../journeyEngine';

describe('Shiji Journey Historical Database & Engine', () => {
  it('starts from Five Emperors (五帝本纪) and covers all 7 chronological Shiji eras', () => {
    expect(ERAS[0].id).toBe('five_emperors');
    expect(ERAS[0].title).toBe('五帝本纪');
    expect(EVENTS[0].eraId).toBe('five_emperors');
    expect(EVENTS[EVENTS.length - 1].eraId).toBe('han_shiji');
    expect(EVENTS.length).toBe(28);

    const relicIdSet = new Set(RELICS.map((r) => r.id));
    for (const ev of EVENTS) {
      for (const side of [ev.leftChoice, ev.rightChoice]) {
        if (side.grantRelicId) {
          expect(relicIdSet.has(side.grantRelicId)).toBe(true);
        }
        if (side.echoBonus) {
          expect(relicIdSet.has(side.echoBonus.relicId)).toBe(true);
        }
      }
    }
  });

  it('grants relics and triggers cross-era historical echo bonuses when holding matching relic', () => {
    let state = createInitialJourneyState(true);
    // Event 0 (fe_1): left choice grants relic_fushan_tally
    state = makeChoice(state, 'left');
    expect(state.phase).toBe('outcome');
    expect(state.relicIds).toContain('relic_fushan_tally');
    expect(state.pendingOutcome?.relicGained?.id).toBe('relic_fushan_tally');

    // Jump to zh_3 (共和元年) where relic_fushan_tally triggers an echo bonus on leftChoice
    const gongheIndex = EVENTS.findIndex((e) => e.id === 'zh_3');
    expect(gongheIndex).toBeGreaterThan(0);

    const stateAtGonghe = {
      ...createInitialJourneyState(true),
      currentIndex: gongheIndex,
      relicIds: ['relic_fushan_tally'],
    };

    const preview = previewChoiceImpacts(
      EVENTS[gongheIndex],
      'left',
      stateAtGonghe.relicIds
    );
    expect(preview.spirit).toBe('large');

    const afterGonghe = makeChoice(stateAtGonghe, 'left');
    expect(afterGonghe.pendingOutcome?.echoText).toBeDefined();
    expect(afterGonghe.relicIds).toContain('relic_gonghe_slip');
    // Base spirit +11 plus echo spirit +5 = +16 => 66
    expect(afterGonghe.stats.spirit).toBe(66);
  });

  it('transitions across eras with era_transition phase', () => {
    // Event index 3 is the 4th event of Five Emperors; advancing moves to index 4 (Xia & Shang)
    let state = {
      ...createInitialJourneyState(true),
      currentIndex: 3,
    };
    state = makeChoice(state, 'left');
    state = continueJourney(state);
    expect(state.phase).toBe('era_transition');
    expect(EVENTS[state.currentIndex].eraId).toBe('xia_shang');

    state = enterCurrentEra(state);
    expect(state.phase).toBe('traveling');
  });

  it('detects imbalance endings when any dimension reaches 0 or 100', () => {
    expect(
      checkImbalanceEndingId({
        livelihood: 0,
        order: 50,
        martial: 50,
        spirit: 50,
      })
    ).toBe('end_livelihood_low');

    expect(
      checkImbalanceEndingId({
        livelihood: 50,
        order: 50,
        martial: 100,
        spirit: 50,
      })
    ).toBe('end_martial_high');
  });

  it('can complete a balanced 28-scene journey from Five Emperors to Sima Qian', () => {
    let state = createInitialJourneyState(true);

    // Adaptive balanced traveler strategy: pick whichever side keeps stats closest to 55
    while (state.phase !== 'ending') {
      if (state.phase === 'era_transition') {
        state = enterCurrentEra(state);
      }
      if (state.phase === 'traveling') {
        const leftTrial = makeChoice(state, 'left');
        const rightTrial = makeChoice(state, 'right');

        const scoreStats = (s: typeof state.stats) => {
          if (checkImbalanceEndingId(s)) return -9999;
          return -(
            Math.abs(s.livelihood - 52) +
            Math.abs(s.order - 52) +
            Math.abs(s.martial - 48) +
            Math.abs(s.spirit - 60)
          );
        };

        const side =
          scoreStats(leftTrial.stats) >= scoreStats(rightTrial.stats)
            ? 'left'
            : 'right';
        state = makeChoice(state, side);
        state = continueJourney(state);
      }
    }

    expect(state.stepsTaken).toBe(28);
    expect(state.endingId).toBeTruthy();
    const ending = ENDINGS.find((e) => e.id === state.endingId);
    expect(ending?.type).toBe('complete');

    expect(
      evaluateCompletionEndingId(
        { livelihood: 60, order: 58, martial: 45, spirit: 72 },
        ['a', 'b', 'c', 'd', 'e']
      )
    ).toBe('end_grand_historian');
  });
});

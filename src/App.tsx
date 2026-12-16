import { useCallback, useEffect, useMemo, useState } from 'react';
import { soundscape } from './audio/guqinSynth';
import { CodexModal } from './components/CodexModal';
import { DimensionMeters } from './components/DimensionMeters';
import { EraTimeline } from './components/EraTimeline';
import { DIMENSIONS, ENDINGS, ERAS, EVENTS, RELICS } from './data/shijiData';
import {
  continueJourney,
  createInitialJourneyState,
  enterCurrentEra,
  getCurrentEvent,
  getEndingById,
  getEraById,
  getRelicById,
  loadActiveJourney,
  loadArchive,
  makeChoice,
  previewChoiceImpacts,
  recordJourneyArchive,
  saveActiveJourney,
} from './engine/journeyEngine';
import type { JourneyState, PersistentArchive } from './types/game';

export function App() {
  const [savedRun, setSavedRun] = useState<JourneyState | null>(() =>
    loadActiveJourney()
  );
  const [state, setState] = useState<JourneyState>(() =>
    createInitialJourneyState(false)
  );
  const [archive, setArchive] = useState<PersistentArchive>(() =>
    loadArchive()
  );
  const [hoverSide, setHoverSide] = useState<'left' | 'right' | null>(null);
  const [codexOpen, setCodexOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  const currentEvent = useMemo(() => getCurrentEvent(state), [state]);
  const currentEra = useMemo(
    () => getEraById(currentEvent.eraId),
    [currentEvent.eraId]
  );

  const previewImpacts = useMemo(() => {
    if (state.phase !== 'traveling' || !hoverSide) return null;
    return previewChoiceImpacts(currentEvent, hoverSide, state.relicIds);
  }, [state.phase, hoverSide, currentEvent, state.relicIds]);

  // Synchronize active run with localStorage
  useEffect(() => {
    if (state.phase !== 'title') {
      saveActiveJourney(state);
    }
  }, [state]);

  const handleStartFresh = useCallback(() => {
    soundscape.playEraBell();
    setHoverSide(null);
    const fresh = createInitialJourneyState(true);
    setState(fresh);
    saveActiveJourney(fresh);
    setSavedRun(null);
  }, []);

  const handleResumeSaved = useCallback(() => {
    if (!savedRun) return;
    soundscape.playPluck('left');
    setHoverSide(null);
    setState(savedRun);
  }, [savedRun]);

  const handleReturnTitle = useCallback(() => {
    setHoverSide(null);
    if (state.phase !== 'ending' && state.phase !== 'title') {
      saveActiveJourney(state);
      setSavedRun(state);
    }
    setState(createInitialJourneyState(false));
  }, [state]);

  const handleSelectChoice = useCallback(
    (side: 'left' | 'right') => {
      if (state.phase !== 'traveling') return;
      setHoverSide(null);
      const next = makeChoice(state, side);
      if (next.pendingOutcome?.relicGained) {
        soundscape.playRelicChime();
        setArchive((prev) => recordJourneyArchive(prev, next));
      } else {
        soundscape.playPluck(side);
      }
      setState(next);
    },
    [state]
  );

  const handleContinue = useCallback(() => {
    if (state.phase !== 'outcome') return;
    const next = continueJourney(state);
    if (next.phase === 'era_transition' || next.phase === 'ending') {
      soundscape.playEraBell();
    } else {
      soundscape.playPluck('right');
    }
    if (next.phase === 'ending') {
      setArchive((prev) => recordJourneyArchive(prev, next));
      setSavedRun(null);
    }
    setState(next);
  }, [state]);

  const handleEnterEra = useCallback(() => {
    if (state.phase !== 'era_transition') return;
    soundscape.playPluck('left');
    setState((prev) => enterCurrentEra(prev));
  }, [state.phase]);

  const handleToggleAudio = useCallback(() => {
    setAudioEnabled((prev) => {
      const next = !prev;
      soundscape.setEnabled(next);
      if (next) soundscape.playPluck('right');
      return next;
    });
  }, []);

  // Keyboard shortcuts for smooth historical reading & decision-making
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (codexOpen) {
        if (e.key === 'Escape') {
          setCodexOpen(false);
        }
        return;
      }

      if (state.phase === 'traveling') {
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
          e.preventDefault();
          handleSelectChoice('left');
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          e.preventDefault();
          handleSelectChoice('right');
        }
      } else if (state.phase === 'outcome') {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          handleContinue();
        }
      } else if (state.phase === 'era_transition') {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          handleEnterEra();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    codexOpen,
    state.phase,
    handleSelectChoice,
    handleContinue,
    handleEnterEra,
  ]);

  const leftEchoRelic =
    currentEvent.leftChoice.echoBonus &&
    state.relicIds.includes(currentEvent.leftChoice.echoBonus.relicId)
      ? getRelicById(currentEvent.leftChoice.echoBonus.relicId)
      : undefined;

  const rightEchoRelic =
    currentEvent.rightChoice.echoBonus &&
    state.relicIds.includes(currentEvent.rightChoice.echoBonus.relicId)
      ? getRelicById(currentEvent.rightChoice.echoBonus.relicId)
      : undefined;

  const activeEnding = state.endingId ? getEndingById(state.endingId) : null;

  return (
    <div className="journey-shell">
      <header className="top-bar">
        <div className="brand-group">
          <span className="seal-stamp" aria-hidden="true">
            史
          </span>
          <div className="brand-titles">
            <h1>太史行记</h1>
            <p className="brand-subtitle">
              自《五帝本纪》至汉家兰台 · 第三视角时光旅人见闻录
            </p>
          </div>
        </div>

        <div className="top-actions">
          <button
            id="btn-open-codex"
            type="button"
            className="ink-btn"
            onClick={() => setCodexOpen(true)}
          >
            行囊书箧
            <span className="badge-count">
              {state.phase === 'title'
                ? archive.discoveredRelicIds.length
                : state.relicIds.length}
            </span>
          </button>

          <button
            id="btn-toggle-audio"
            type="button"
            className="ink-btn"
            onClick={handleToggleAudio}
            aria-pressed={audioEnabled}
          >
            {audioEnabled ? '雅乐：启' : '雅乐：静'}
          </button>

          {state.phase !== 'title' && (
            <button
              id="btn-return-title"
              type="button"
              className="ink-btn"
              onClick={handleReturnTitle}
            >
              归卷首页
            </button>
          )}
        </div>
      </header>

      <main>
        {state.phase === 'title' && (
          <section className="title-stage" aria-label="游戏序卷">
            <div className="hero-banner-wrap">
              <img
                src="/assets/journey_scroll.jpg"
                alt="背负竹简的古风行者伫立松崖，俯瞰自远古篝火、夏商青铜鼎、战国车马至秦汉城阙的历史长河"
                className="hero-banner-img"
              />
              <div className="hero-vignette">
                <p className="hero-epigraph">
                  “究天人之际，通古今之变，成一家之言。” —— 司马迁《太史公自序》
                </p>
              </div>
            </div>

            <div className="title-body">
              <p className="title-lead">
                你并非高居庙堂的帝王将相，而是一名背负素简行囊的<strong>时光行者</strong>。
                从涿鹿山下的远古晨雾出发，你将以<strong>第三人称见证者</strong>之眼，走过尧舜禅让、大禹疏川、商周鼎革、陈蔡弦歌、商君立木、易水寒风与乌江夜雾，在<strong>苍生、礼法、兵戈、史心</strong>的微妙失衡与守衡间做出抉择，直至提灯步入汉代兰台，与太史公司马迁共成百三十篇青史。
              </p>

              <div className="era-preview-strip" aria-label="七卷通史脉络">
                {ERAS.map((era) => (
                  <span key={era.id} className="era-chip">
                    {era.scrollNumber} · {era.title}
                  </span>
                ))}
              </div>

              <div className="title-cta-row">
                <div className="cta-buttons">
                  <button
                    id="btn-start-journey"
                    type="button"
                    className="ink-btn ink-btn-primary cta-large"
                    onClick={handleStartFresh}
                  >
                    踏入五帝晨雾 · 启程
                  </button>

                  {savedRun && (
                    <button
                      id="btn-resume-journey"
                      type="button"
                      className="ink-btn cta-large"
                      onClick={handleResumeSaved}
                    >
                      续接前程（第 {savedRun.currentIndex + 1}/{EVENTS.length} 幕）
                    </button>
                  )}
                </div>

                <div className="archive-summary">
                  信物收录 {archive.discoveredRelicIds.length}/{RELICS.length} ·
                  太史公曰 {archive.unlockedEndingIds.length}/{ENDINGS.length}
                </div>
              </div>
            </div>
          </section>
        )}

        {(state.phase === 'traveling' ||
          state.phase === 'outcome' ||
          state.phase === 'era_transition') && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <EraTimeline currentEraId={currentEra.id} />
            <DimensionMeters
              stats={state.stats}
              previewImpacts={previewImpacts}
            />

            {state.phase === 'era_transition' && (
              <article className="era-transition-card" aria-live="polite">
                <span className="era-scroll-vol">
                  {currentEra.scrollNumber} · {currentEra.periodLabel}
                </span>
                <h2 className="era-transition-title">{currentEra.title}</h2>
                <div className="era-transition-section">
                  {currentEra.shijiSection}
                </div>
                <p className="era-transition-summary">{currentEra.summary}</p>
                <button
                  id="btn-enter-era"
                  type="button"
                  className="ink-btn ink-btn-primary cta-large"
                  onClick={handleEnterEra}
                >
                  展卷步入此世 →
                </button>
              </article>
            )}

            {(state.phase === 'traveling' || state.phase === 'outcome') && (
              <article
                className={`scroll-card ${
                  hoverSide === 'left'
                    ? 'tilt-left'
                    : hoverSide === 'right'
                      ? 'tilt-right'
                      : ''
                }`}
              >
                <div className="event-header">
                  <div>
                    <span className="event-era-tag">
                      {currentEra.scrollNumber} · {currentEra.title} · 第{' '}
                      {state.currentIndex + 1}/{EVENTS.length} 幕
                    </span>
                    <h2 className="event-title">{currentEvent.title}</h2>
                  </div>

                  <div className="witness-meta">
                    <div>
                      {currentEvent.yearLabel} · {currentEvent.location}
                    </div>
                    <span className="witness-role-badge">
                      行者视角：{currentEvent.witnessRole}
                    </span>
                  </div>
                </div>

                <blockquote className="shiji-quote-box">
                  <p className="shiji-quote-text">“{currentEvent.shijiQuote}”</p>
                  <footer className="shiji-quote-source">
                    —— {currentEvent.shijiSource}
                  </footer>
                </blockquote>

                <p className="event-narrative">{currentEvent.narrative}</p>

                {state.phase === 'traveling' && (
                  <div className="choices-grid">
                    <button
                      id="btn-choice-left"
                      type="button"
                      className="choice-card"
                      onMouseEnter={() => setHoverSide('left')}
                      onMouseLeave={() => setHoverSide(null)}
                      onFocus={() => setHoverSide('left')}
                      onBlur={() => setHoverSide(null)}
                      onClick={() => handleSelectChoice('left')}
                    >
                      <div className="choice-top-row">
                        <span className="choice-stance">
                          {currentEvent.leftChoice.stance}
                        </span>
                        <span className="choice-keyhint">← 左择</span>
                      </div>
                      <p className="choice-label">
                        {currentEvent.leftChoice.label}
                      </p>
                      {leftEchoRelic && (
                        <div className="choice-tags-row">
                          <span className="echo-ready-tag">
                            ✦ 信物共鸣：《{leftEchoRelic.name}》
                          </span>
                        </div>
                      )}
                    </button>

                    <button
                      id="btn-choice-right"
                      type="button"
                      className="choice-card"
                      onMouseEnter={() => setHoverSide('right')}
                      onMouseLeave={() => setHoverSide(null)}
                      onFocus={() => setHoverSide('right')}
                      onBlur={() => setHoverSide(null)}
                      onClick={() => handleSelectChoice('right')}
                    >
                      <div className="choice-top-row">
                        <span className="choice-stance">
                          {currentEvent.rightChoice.stance}
                        </span>
                        <span className="choice-keyhint">右择 →</span>
                      </div>
                      <p className="choice-label">
                        {currentEvent.rightChoice.label}
                      </p>
                      {rightEchoRelic && (
                        <div className="choice-tags-row">
                          <span className="echo-ready-tag">
                            ✦ 信物共鸣：《{rightEchoRelic.name}》
                          </span>
                        </div>
                      )}
                    </button>
                  </div>
                )}

                {state.phase === 'outcome' && state.pendingOutcome && (
                  <div className="outcome-panel" aria-live="polite">
                    <div className="outcome-chosen-line">
                      【{state.pendingOutcome.stance}】你选择了：
                      {state.pendingOutcome.choiceLabel}
                    </div>

                    <p className="outcome-text">
                      {state.pendingOutcome.outcomeText}
                    </p>

                    {state.pendingOutcome.echoText && (
                      <div className="echo-callout">
                        <strong>
                          ✦ 历史回响（《{state.pendingOutcome.echoRelicName}》）：
                        </strong>
                        {state.pendingOutcome.echoText}
                      </div>
                    )}

                    {state.pendingOutcome.relicGained && (
                      <div className="relic-callout">
                        <span className="relic-seal">
                          {state.pendingOutcome.relicGained.symbol}
                        </span>
                        <div>
                          <strong>
                            信物入囊：《{state.pendingOutcome.relicGained.name}》
                          </strong>
                          <div style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
                            {state.pendingOutcome.relicGained.description}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="deltas-strip">
                      {DIMENSIONS.map((dim) => {
                        const delta = state.pendingOutcome?.deltas[dim.key];
                        if (!delta) return null;
                        return (
                          <span
                            key={dim.key}
                            className={`delta-pill ${delta > 0 ? 'pos' : 'neg'}`}
                          >
                            {dim.label} {delta > 0 ? `+${delta}` : delta}
                          </span>
                        );
                      })}
                    </div>

                    <div className="outcome-footer">
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        按空格或回车可继续前行
                      </span>
                      <button
                        id="btn-continue-journey"
                        type="button"
                        className="ink-btn ink-btn-primary"
                        onClick={handleContinue}
                      >
                        步入下一段岁月 →
                      </button>
                    </div>
                  </div>
                )}
              </article>
            )}
          </div>
        )}

        {state.phase === 'ending' && activeEnding && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
            <DimensionMeters stats={state.stats} previewImpacts={null} />

            <section className="ending-card" aria-live="polite">
              <span
                className={`ending-badge ${
                  activeEnding.type === 'complete' ? 'complete' : 'imbalance'
                }`}
              >
                {activeEnding.type === 'complete'
                  ? '青史终章 · 百三十篇成书'
                  : '岁月漩涡 · 行旅中道折笔'}
              </span>

              <h2 className="ending-title">{activeEnding.title}</h2>
              <p className="ending-subtitle">{activeEnding.subtitle}</p>

              <div className="taishigong-box">
                <p className="taishigong-text">
                  {activeEnding.taishigongComment}
                </p>
              </div>

              <p className="ending-epilogue">{activeEnding.epilogue}</p>

              <div className="ending-stats-summary">
                <span>亲历现场：{state.stepsTaken}/{EVENTS.length} 幕</span>
                <span>·</span>
                <span>携归信物：{state.relicIds.length} 件</span>
                <span>·</span>
                <span>
                  终局四维：苍生 {state.stats.livelihood} / 礼法 {state.stats.order} /
                  兵戈 {state.stats.martial} / 史心 {state.stats.spirit}
                </span>
              </div>

              <div className="cta-buttons">
                <button
                  id="btn-restart-journey"
                  type="button"
                  className="ink-btn ink-btn-primary cta-large"
                  onClick={handleStartFresh}
                >
                  重返五帝晨雾 · 再启新程
                </button>
                <button
                  id="btn-ending-codex"
                  type="button"
                  className="ink-btn cta-large"
                  onClick={() => setCodexOpen(true)}
                >
                  查阅行囊与《太史公曰》图鉴
                </button>
              </div>
            </section>
          </div>
        )}
      </main>

      <CodexModal
        isOpen={codexOpen}
        onClose={() => setCodexOpen(false)}
        currentRelicIds={state.relicIds}
        chronicle={state.chronicle}
        archive={archive}
      />
    </div>
  );
}

export default App;

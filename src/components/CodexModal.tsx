import { useState } from 'react';
import { ENDINGS, RELICS } from '../data/shijiData';
import type { ChronicleEntry, PersistentArchive } from '../types/game';

interface CodexModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRelicIds: string[];
  chronicle: ChronicleEntry[];
  archive: PersistentArchive;
}

type CodexTab = 'relics' | 'chronicle' | 'endings';

export function CodexModal({
  isOpen,
  onClose,
  currentRelicIds,
  chronicle,
  archive,
}: CodexModalProps) {
  const [tab, setTab] = useState<CodexTab>('relics');

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="codex-modal-title"
      onClick={onClose}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2 id="codex-modal-title">行者行囊与《太史公书》图鉴</h2>
          <button
            id="btn-close-codex"
            type="button"
            className="ink-btn"
            onClick={onClose}
          >
            合上书箧
          </button>
        </header>

        <div className="modal-tabs" role="tablist">
          <button
            id="tab-codex-relics"
            type="button"
            role="tab"
            aria-selected={tab === 'relics'}
            className={`tab-btn ${tab === 'relics' ? 'active' : ''}`}
            onClick={() => setTab('relics')}
          >
            行囊信物 ({archive.discoveredRelicIds.length}/{RELICS.length})
          </button>
          <button
            id="tab-codex-chronicle"
            type="button"
            role="tab"
            aria-selected={tab === 'chronicle'}
            className={`tab-btn ${tab === 'chronicle' ? 'active' : ''}`}
            onClick={() => setTab('chronicle')}
          >
            本程札记 ({chronicle.length})
          </button>
          <button
            id="tab-codex-endings"
            type="button"
            role="tab"
            aria-selected={tab === 'endings'}
            className={`tab-btn ${tab === 'endings' ? 'active' : ''}`}
            onClick={() => setTab('endings')}
          >
            太史公曰 ({archive.unlockedEndingIds.length}/{ENDINGS.length})
          </button>
        </div>

        <div className="modal-content">
          {tab === 'relics' &&
            RELICS.map((relic) => {
              const heldNow = currentRelicIds.includes(relic.id);
              const discoveredEver =
                heldNow || archive.discoveredRelicIds.includes(relic.id);
              return (
                <div
                  key={relic.id}
                  className={`codex-item ${discoveredEver ? '' : 'locked'}`}
                >
                  <span className="relic-seal">
                    {discoveredEver ? relic.symbol : '？'}
                  </span>
                  <div className="codex-item-body">
                    <h3>
                      {discoveredEver ? relic.name : '未寻获的历史信物'}{' '}
                      {heldNow && (
                        <span className="codex-meta-tag">· 本程随身携带</span>
                      )}
                    </h3>
                    <div className="codex-meta-tag">{relic.shijiSource}</div>
                    <p>
                      {discoveredEver
                        ? relic.description
                        : '穿行于对应历史卷章并做出特定抉择后可收入行囊，并在后世触发历史回响。'}
                    </p>
                  </div>
                </div>
              );
            })}

          {tab === 'chronicle' &&
            (chronicle.length === 0 ? (
              <p style={{ color: 'var(--ink-muted)', textAlign: 'center' }}>
                行囊素简尚空，踏入历史长河后将在此记录你的每一幕见证。
              </p>
            ) : (
              chronicle.map((item, idx) => (
                <div key={`${item.eventId}-${idx}`} className="codex-item">
                  <span className="relic-seal">{idx + 1}</span>
                  <div className="codex-item-body">
                    <div className="codex-meta-tag">
                      {item.yearLabel} · {item.shijiSource}
                    </div>
                    <h3>{item.eventTitle}</h3>
                    <p>
                      <strong>行者抉择：</strong>
                      {item.choiceLabel}
                    </p>
                    <p>{item.outcomeText}</p>
                    {item.echoText && (
                      <p style={{ color: 'var(--jade-bronze)', marginTop: 4 }}>
                        <strong>信物回响：</strong>
                        {item.echoText}
                      </p>
                    )}
                  </div>
                </div>
              ))
            ))}

          {tab === 'endings' &&
            ENDINGS.map((ending) => {
              const unlocked = archive.unlockedEndingIds.includes(ending.id);
              return (
                <div
                  key={ending.id}
                  className={`codex-item ${unlocked ? '' : 'locked'}`}
                >
                  <span className="relic-seal">
                    {unlocked ? (ending.type === 'complete' ? '终' : '诫') : '？'}
                  </span>
                  <div className="codex-item-body">
                    <h3>{unlocked ? ending.title : '尚未解锁的《太史公曰》'}</h3>
                    <div className="codex-meta-tag">{ending.subtitle}</div>
                    <p>
                      {unlocked
                        ? ending.taishigongComment
                        : '在旅途中达成特定四维归宿或走完三千年全程后解锁此篇评语。'}
                    </p>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}

import { ERAS } from '../data/shijiData';
import type { EraId } from '../types/game';

interface EraTimelineProps {
  currentEraId: EraId;
}

export function EraTimeline({ currentEraId }: EraTimelineProps) {
  const activeIdx = ERAS.findIndex((e) => e.id === currentEraId);

  return (
    <nav className="timeline-bar" aria-label="史记七卷编年进度">
      {ERAS.map((era, idx) => {
        const stateClass =
          idx === activeIdx
            ? 'is-active'
            : idx < activeIdx
              ? 'is-past'
              : '';
        return (
          <div
            key={era.id}
            className={`timeline-node ${stateClass}`}
            title={`${era.scrollNumber} · ${era.title}（${era.periodLabel}）`}
          >
            <span className="timeline-vol">{era.scrollNumber}</span>
            <span className="timeline-name">{era.title}</span>
          </div>
        );
      })}
    </nav>
  );
}

import { DIMENSIONS } from '../data/shijiData';
import type { ImpactMagnitude } from '../engine/journeyEngine';
import type { DimensionKey, Stats } from '../types/game';

interface DimensionMetersProps {
  stats: Stats;
  previewImpacts: Record<DimensionKey, ImpactMagnitude> | null;
}

export function DimensionMeters({
  stats,
  previewImpacts,
}: DimensionMetersProps) {
  return (
    <section className="dimensions-grid" aria-label="天人四维衡度">
      {DIMENSIONS.map((dim) => {
        const val = stats[dim.key];
        const impact = previewImpacts ? previewImpacts[dim.key] : 'none';
        const isLowDanger = val <= 18;
        const isHighDanger = val >= 82;
        const isDanger = isLowDanger || isHighDanger;

        let hintText = dim.shortDesc;
        if (isLowDanger) hintText = `⚠ ${dim.lowWarn}`;
        if (isHighDanger) hintText = `⚠ ${dim.highWarn}`;

        return (
          <div
            key={dim.key}
            id={`meter-${dim.key}`}
            className={`dim-card ${impact !== 'none' ? 'is-affected' : ''} ${
              isDanger ? 'is-danger' : ''
            }`}
          >
            <div className="dim-top">
              <span className="dim-label">{dim.label}</span>
              <div className="dim-meta-right">
                <span className="impact-dots" aria-hidden="true">
                  {impact === 'small' && <span className="impact-dot" />}
                  {impact === 'large' && (
                    <>
                      <span className="impact-dot large" />
                      <span className="impact-dot large" />
                    </>
                  )}
                </span>
                <span className="dim-value">{val}</span>
              </div>
            </div>
            <div className="dim-track">
              <div className="dim-fill" style={{ width: `${val}%` }} />
            </div>
            <div className="dim-hint" title={hintText}>
              {hintText}
            </div>
          </div>
        );
      })}
    </section>
  );
}

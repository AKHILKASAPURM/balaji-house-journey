'use client';

export const questWorlds = [
  { title: 'Land of Foundations', short: 'Foundations', seal: 'Foundation Seal', icon: '⌂' },
  { title: 'Courtyard of Living', short: 'Courtyard', seal: 'Household Seal', icon: '◌' },
  { title: 'Gallery of Styles', short: 'Gallery', seal: 'Style Seal', icon: '✦' },
  { title: 'Treasury of Budget', short: 'Treasury', seal: 'Treasury Seal', icon: '◇' },
  { title: 'Path of Completion', short: 'Completion', seal: 'Vision Architect', icon: '♛' },
] as const;

type MapProps = {
  activeWorld: number;
  unlocked: boolean[];
  completed: boolean[];
  onSelect: (world: number) => void;
  compact?: boolean;
};

export function Seal({ symbol = '✦', label }: { symbol?: string; label?: string }) {
  return <span className="quest-seal" aria-label={label}>{symbol}</span>;
}

export function QuestHud({ xp, seals, activeWorld, onMap }: { xp: number; seals: number; activeWorld: number; onMap: () => void }) {
  return <header className="quest-hud">
    <button type="button" className="hud-brand" onClick={onMap} aria-label="Open the quest map">
      <Seal symbol="✦" /> <span>Balaji</span>
    </button>
    <button type="button" className="hud-map" onClick={onMap} aria-expanded={false}>
      <span aria-hidden="true">⌘</span> Map
    </button>
    <div className="xp-counter" aria-label={`${xp} Vision Points`}>
      <span aria-hidden="true">✧</span><b>{xp}</b><small>VP</small>
    </div>
    <div className="seal-counter" aria-label={`${seals} seals earned. Current region: ${questWorlds[Math.min(activeWorld, 4)].short}`}>
      <span aria-hidden="true">◈</span><b>{seals}/5</b>
    </div>
  </header>;
}

export function QuestMap({ activeWorld, unlocked, completed, onSelect, compact = false }: MapProps) {
  return <section className={`quest-map ${compact ? 'compact' : ''}`} aria-label="Royal Architect's world map">
    <div className="map-sky" aria-hidden="true">
      <svg viewBox="0 0 900 420" role="img">
        <title>Illustrated quest route through five home-vision worlds</title>
        <path className="map-route" d="M86 312C180 257 219 327 304 248S416 193 492 252 619 308 681 223 778 160 833 92" />
        <path className="map-hill hill-a" d="M0 350 134 228l115 103 137-144 126 138 103-92 126 122 159-82v147H0z" />
        <path className="map-hill hill-b" d="M0 386 166 274l111 101 147-120 107 100 112-66 105 95 152-114v150H0z" />
        <g className="map-stars"><circle cx="105" cy="74" r="3"/><circle cx="240" cy="113" r="2"/><circle cx="423" cy="64" r="3"/><circle cx="611" cy="102" r="2"/><circle cx="777" cy="49" r="3"/></g>
      </svg>
    </div>
    <ol className="map-worlds">
      {questWorlds.map((world, index) => {
        const available = unlocked[index];
        const done = completed[index];
        return <li key={world.title} className={`map-world world-${index} ${available ? 'unlocked' : 'locked'} ${done ? 'completed' : ''} ${activeWorld === index ? 'active' : ''}`}>
          <button type="button" disabled={!available} onClick={() => onSelect(index)} aria-current={activeWorld === index ? 'step' : undefined}>
            <span className="world-marker">{done ? <Seal symbol={world.icon} label={`${world.seal} earned`} /> : world.icon}</span>
            <span className="world-copy"><b>{world.short}</b><small>{done ? world.seal : available ? 'Ready to explore' : 'Locked'}</small></span>
          </button>
        </li>;
      })}
    </ol>
    {!compact && <p className="map-caption">Choose any restored region to revisit it. Locked regions open as your blueprint takes shape.</p>}
  </section>;
}

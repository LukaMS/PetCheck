import { useRef, useState } from 'react';
import { Move3d, RotateCw } from 'lucide-react';
import type { Species } from '../data/types';
import { AnimalArt } from './AnimalArt';

const W = 600;
const H = 360;

interface Props {
  species: Species;
  selected?: string;
  onSelect?: (regionId: string) => void;
  mini?: boolean;
}

export function BodyMap({ species, selected, onSelect, mini = false }: Props) {
  const [angle, setAngle] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null);
  const regions = species.regions.filter((r) => r.hotspot);

  const svg = (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Side view of a ${species.name.toLowerCase()}`} style={{ transform: flipped ? 'scaleX(-1)' : undefined }}>
      <AnimalArt species={species.id} />
      {regions.map((r) => (
        <ellipse
          key={r.id}
          className={`hotspot${selected === r.id ? ' selected' : ''}`}
          cx={r.hotspot!.cx}
          cy={r.hotspot!.cy}
          rx={r.hotspot!.rx}
          ry={r.hotspot!.ry}
          onClick={mini ? undefined : () => !drag.current?.moved && onSelect?.(r.id)}
          style={mini ? { cursor: 'default' } : undefined}
          aria-hidden="true"
        />
      ))}
    </svg>
  );

  if (mini) return <div className="mini-map">{svg}</div>;

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, start: angle, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 6 && !drag.current.moved) {
      drag.current.moved = true;
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (drag.current.moved) setAngle(Math.max(-85, Math.min(85, drag.current.start + dx * 0.45)));
  };
  const onUp = () => {
    if (!drag.current) return;
    if (drag.current.moved && Math.abs(angle) > 50) setFlipped((f) => !f);
    setAngle(0);
    setDragging(false);
    setTimeout(() => (drag.current = null), 0);
  };

  return (
    <>
      <div
        className={`map-stage${dragging ? ' dragging' : ''}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div className="map-rotor" style={{ transform: `rotateY(${angle}deg)` }}>
          {svg}
          {regions.map((r) => {
            const x = flipped ? W - r.pin!.x : r.pin!.x;
            return (
              <button
                key={r.id}
                type="button"
                className="pin"
                aria-pressed={selected === r.id}
                style={{ left: `${(x / W) * 100}%`, top: `${(r.pin!.y / H) * 100}%` }}
                onClick={() => !drag.current?.moved && onSelect?.(r.id)}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>
      <div className="row gap-16 wrap" style={{ justifyContent: 'center' }}>
        <span className="rotate-hint">
          <Move3d size={18} aria-hidden="true" /> Drag the model to turn it
        </span>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setFlipped((f) => !f)}>
          <RotateCw size={16} aria-hidden="true" /> Show {flipped ? 'left' : 'right'} side
        </button>
      </div>
    </>
  );
}

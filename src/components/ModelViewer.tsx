import { createElement } from 'react';
import { useDeck } from '../deck/DeckContext';

/* Wrapper for Google's <model-viewer> custom element (loaded from index.html).
   Auto-frames the GLB, orbits on drag, and stays still in thumbnails. */
export default function ModelViewer({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const { isStatic } = useDeck();
  return (
    <div className="model-stage">
      <div className="model-glow" aria-hidden />
      {createElement('model-viewer' as any, {
        src,
        alt,
        'camera-controls': true,
        'auto-rotate': !isStatic,
        'auto-rotate-delay': 600,
        'rotation-per-second': '12deg',
        'shadow-intensity': '1.4',
        'shadow-softness': '0.85',
        'environment-image': 'neutral',
        exposure: '0.94',
        'interaction-prompt': isStatic ? 'none' : 'auto',
        style: { width: '100%', height: '100%' },
      } as any)}
      <span className="model-badge">3D · GLB</span>
      <span className="model-hint">Drag to orbit · scroll to zoom</span>
    </div>
  );
}

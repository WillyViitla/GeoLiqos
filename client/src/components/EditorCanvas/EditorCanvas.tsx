// client/src/components/EditorCanvas/EditorCanvas.tsx
import { useRef } from 'react';
import { Stage, Layer, Group, Image, Text, Rect, Circle, Line } from 'react-konva';
import { useEditor } from '@/context/useEditor';
import useImage from 'use-image';
import TextToolbar from './TextToolbar';
import MapColorPopover from './MapColorPopover';

export default function EditorCanvas() {
  const { project, selectedId, updateLayer, selectLayer } = useEditor();
  const stageRef = useRef<any>(null);
  const [bg] = useImage(project.backgroundUrl); // country SVG

  /* ---------- layer render ---------- */
  const renderLayer = (l: any) => {
    const isSelected = l.id === selectedId;

    const common = {
      id: l.id,
      x: l.transform.x,
      y: l.transform.y,
      scaleX: l.transform.scaleX ?? 1,
      scaleY: l.transform.scaleY ?? 1,
      rotation: l.transform.rotation ?? 0,
      draggable: !l.locked, // ⬅️ honour lock
      onClick: () => selectLayer(l.id),
      onTap: () => selectLayer(l.id),
      onDragEnd: (e: any) =>
        updateLayer(l.id, (ln: any) => ({
          ...ln,
          transform: { ...ln.transform, x: e.target.x(), y: e.target.y() },
        })),
    };

    /* ---------- MAP (country) ---------- */
    /* ---------- MAP (country) ---------- */
    /* ---------- MAP (country) ---------- */
    /* ---------- MAP (country) ---------- */
    if (l.type === 'map') {
        const isSelected = l.id === selectedId;
        return (
            <Group
            key={l.id}
            {...common}
            draggable={!l.locked} // ⬅️ honour lock
            style={{ filter: 'invert(1) brightness(1.2)' }} // old CSS white-out
            >
            {/* the actual SVG image */}
            <Image
                image={bg}
                scaleX={0.45}
                scaleY={0.45}
                onClick={() => selectLayer(l.id)}
            />

            {/* safe-frame (selected only) */}
            {isSelected && (
                <Rect
                x={-6} y={-6}
                width={bg.width * 0.45 + 12}
                height={bg.height * 0.45 + 12}
                stroke="#34d399" strokeWidth={2} dash={[4, 4]}
                listening={false}
                />
            )}
            </Group>
        );
    }

    /* ---------- TEXT ---------- */
    if (l.type === 'text') {
      return (
        <Group key={l.id} {...common}>
          {/* invisible hit-box */}
          <Rect
            x={0}
            y={-(l.transform.height ?? 40) / 2}
            width={l.transform.width ?? 200}
            height={l.transform.height ?? 40}
            fill="rgba(0,0,0,0)"
            onClick={() => selectLayer(l.id)}
          />
          <Text
            text={l.text}
            fontSize={l.style?.fontSize ?? 20}
            fill={l.style?.fill ?? '#fff'}
            fontStyle={l.style?.fontStyle ?? 'normal'}
            align={l.style?.align ?? 'left'}
            textDecoration={l.style?.textDecoration ?? ''}
            onDblClick={() => {
              const newText = prompt('Edit text:', l.text);
              if (newText !== null) updateLayer(l.id, (ln: any) => ({ ...ln, text: newText }));
            }}
          />
          {isSelected && !l.locked && (
            <Konva.Transformer anchorSize={6} boundBoxFunc={(oldBox, newBox) => newBox} />
          )}
        </Group>
      );
    }

    /* ---------- USER IMAGES / SHAPES (unchanged) ---------- */
    if (l.type === 'image') return <MapImage key={l.id} {...common} url={l.assetId!} />;

    if (l.type === 'shape') {
      const { kind, style } = l.shape;
      if (kind === 'rect')
        return <Rect key={l.id} {...common} {...style} width={l.transform.width} height={l.transform.height} />;
      if (kind === 'circle')
        return <Circle key={l.id} {...common} {...style} radius={(l.transform.width ?? 100) / 2} />;
      if (kind === 'line')
        return <Line key={l.id} {...common} {...style} points={style.points ?? [0, 0, 100, 100]} />;
    }
    return null;
  };

  /* ---------- stage ---------- */
  return (
    <div className="flex-1 bg-slate-900 grid place-content-center relative">
      <TextToolbar />
      <MapColorPopover />
      <Stage
        width={window.innerWidth}
        height={window.innerHeight - 96}
        ref={stageRef}
        className="absolute inset-0"
        onMouseDown={(e) => { if (e.target === e.target.getStage()) selectLayer(null); }}
      >
        <Layer>{project.layers.map(renderLayer)}</Layer>
      </Stage>
    </div>
  );
}

/* helper for user images */
function MapImage(props: any) {
  const [img] = useImage(props.url);
  if (!img) return null;
  return <Image {...props} image={img} />;
}
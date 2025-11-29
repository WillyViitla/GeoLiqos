import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useEditor } from '@/context/useEditor';
import Toolbar from '@/components/EditorCanvas/Toolbar';
import EditorCanvas from '@/components/EditorCanvas/EditorCanvas';
import LayerPanel from '@/components/EditorCanvas/LayerPanel';
import { CountryCode } from '@/types/editor';
import useDebouncedSave from '@/hooks/useDebouncedSave';
import useImage from 'use-image';

export default function ConfigureCountry() {
  const { country } = useParams() as { country: CountryCode };
  const { setCountry, addLayer } = useEditor();
  const [mapSvg] = useImage(`/maps/${country}.svg`);
  useDebouncedSave(10_000);

  useEffect(() => {
    setCountry(country);
    if (mapSvg) {
        // add once, replace if already there
        addLayer({
            type: 'map',
            assetId: `/maps/${country}.svg`,
            transform: { x: 0, y: 0, width: mapSvg.width, height: mapSvg.height },
            style: { hue: 0, sat: 0, bright: 0 },
            locked: true, // ⬅️ start locked
        });
    }
  }, [country, mapSvg])

  return (
    <div className="h-screen flex flex-col bg-slate-900 text-slate-100">
      <Toolbar />
      <div className="flex-1 flex">
        <EditorCanvas />
        <LayerPanel />
      </div>
    </div>
  );
}
import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';

export default function Landing() {
  const nav = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
      <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-10">
        GeoLiqos
      </h1>
      <p className="text-slate-300 mb-8 max-w-lg text-center">
        Create beautiful map compositions for the Baltic countries—fully in your browser.
      </p>
      <Button onClick={() => nav('/countries')}>Choose a country</Button>
    </div>
  );
}
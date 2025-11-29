import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useNavigate } from 'react-router-dom';

const countries = [
  { code: 'ee', name: 'Estonia' },
  { code: 'lv', name: 'Latvia' },
  { code: 'lt', name: 'Lithuania' },
] as const;

export default function Countries() {
  const nav = useNavigate();
  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <h2 className="text-3xl font-bold text-slate-100 mb-10 text-center">Select a country</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {countries.map((c) => (
          <Card key={c.code} className="p-6 flex flex-col items-center">
            <img
              src={`/maps/${c.code}.svg`}
              alt={`${c.name} map`}
              className="h-32 mb-4 invert brightness-90"
            />
            <h3 className="text-xl font-semibold text-slate-100 mb-4">{c.name}</h3>
            <Button onClick={() => nav(`/configure/${c.code}`)}>
              Configure my {c.name}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
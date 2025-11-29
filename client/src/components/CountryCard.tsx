import { useNavigate } from 'react-router-dom';
import Button from './ui/Button';

interface Props {
  code: 'ee' | 'lv' | 'lt';
  name: string;
}

export default function CountryCard({ code, name }: Props) {
  const nav = useNavigate();
  return (
    <div className="rounded-2xl bg-white shadow hover:shadow-lg transition p-6 flex flex-col items-center">
      <img src={`/maps/${code}.svg`} alt={`${name} map`} className="h-32 mb-4" />
      <h3 className="text-xl font-semibold mb-4">{name}</h3>
      <Button onClick={() => nav(`/configure/${code}`)}>Configure my {name}</Button>
    </div>
  );
}
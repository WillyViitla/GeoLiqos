import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './routes/Landing';
import Countries from './routes/Countries';
import ConfigureCountry from './routes/ConfigureCountry';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/countries" element={<Countries />} />
        <Route path="/configure/:country" element={<ConfigureCountry />} />
      </Routes>
    </BrowserRouter>
  );
}
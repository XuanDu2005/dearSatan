import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { CreateLetter } from './pages/CreateLetter';
import { LetterExperience } from './pages/LetterExperience';
import { Success } from './pages/Success';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateLetter />} />
        <Route path="/letter/:slug" element={<LetterExperience />} />
        <Route path="/success" element={<Success />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

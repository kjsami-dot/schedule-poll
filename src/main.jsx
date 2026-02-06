import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import CreatePoll from './pages/CreatePoll.jsx';
import VotePoll from './pages/VotePoll.jsx';
import ResultsPoll from './pages/ResultsPoll.jsx';
import NotFound from './pages/NotFound.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<CreatePoll />} />
          <Route path="poll/:id" element={<VotePoll />} />
          <Route path="results/:id" element={<ResultsPoll />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);

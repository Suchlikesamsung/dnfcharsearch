import './App.css'
import MainPage from './pages/MainPage'
import CharacterTimelinePage from '@/pages/CharacterTimelinePage';
import { Routes, Route, Navigate } from 'react-router-dom';


function App() {

  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/timeline/:serverId/:characterId" element={<CharacterTimelinePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App

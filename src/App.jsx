import { Diario } from "./pages/Diario";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { EmotionSelection } from './pages/EmotionSelection';
import { EmotionDetail } from './pages/EmotionDetail';
import { Statistics } from './pages/Statistics';
import { Reminders } from './pages/Reminders';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><Dashboard /></Layout>} />
        <Route path="/track" element={<Layout showNav={false}><EmotionSelection /></Layout>} />
        <Route path="/track/detail" element={<Layout showNav={false}><EmotionDetail /></Layout>} />
        <Route path="/stats" element={<Layout><Statistics /></Layout>} />
        <Route path="/diario" element={<Layout><div className="p-8 text-center">Diario</div></Layout>} />
        <Route path="/profile" element={<Layout><Reminders /></Layout>} />
      </Routes>
    </Router>
  );
}
export default App;

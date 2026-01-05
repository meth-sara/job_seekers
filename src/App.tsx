import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { CVUpload } from './pages/CVUpload';
import { SkillAnalysis } from './pages/SkillAnalysis';
import { JobMatches } from './pages/JobMatches';
import { CareerPaths } from './pages/CareerPaths';
import { CareerRoadmap } from './pages/CareerRoadmap';
import { Dashboard } from './pages/Dashboard';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/upload" element={<CVUpload />} />
            <Route path="/analysis" element={<SkillAnalysis />} />
            <Route path="/jobs" element={<JobMatches />} />
            <Route path="/career" element={<CareerPaths />} />
            <Route path="/career/:role" element={<CareerRoadmap />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;

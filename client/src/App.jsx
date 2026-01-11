import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CollectionForm from './pages/CollectionForm';
import ProcessingForm from './pages/ProcessingForm';
import QualityForm from './pages/QualityForm';
import ChainExplorer from './pages/ChainExplorer';
import Scan from './pages/Scan';
import Records from './pages/Records';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-ayur-cream font-sans">
        <Navbar />
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/collect" element={<CollectionForm />} />
            <Route path="/process" element={<ProcessingForm />} />
            <Route path="/quality" element={<QualityForm />} />
            <Route path="/chain" element={<ChainExplorer />} />
            <Route path="/records" element={<Records />} />
            <Route path="/scan/:id" element={<Scan />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

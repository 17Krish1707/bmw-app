import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Header';
import Home from './pages/Home';
import Models from './pages/Models';

import Electric from './pages/Electric';
import Configurator from './pages/Configurator';
import Discover from './pages/Discover';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/models" element={<Models />} />
        <Route path="/electric" element={<Electric />} />
        <Route path="/configurator" element={<Configurator />} />
        <Route path="/discover" element={<Discover />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

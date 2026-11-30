import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import './App.scss';

const Massages = lazy(() => import('./components/Massages'));
const Courses = lazy(() => import('./components/Courses'));
const Courses2 = lazy(() => import('./components/Courses2'));
const YoniMassage = lazy(() => import('./components/YoniMassage'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  return (
    <Router>
      <Navbar />
      <Suspense fallback={<div className="route-fallback">Завантаження...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/massages" element={<Massages />} />
          <Route path="/courses" element={<Courses2 />} />
          <Route path="/courses-test" element={<Courses />} />
          <Route path="/yoni-massage" element={<YoniMassage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;

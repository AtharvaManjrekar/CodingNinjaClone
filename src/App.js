import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DarkModeProvider } from './contexts/DarkModeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Stats from './components/Stats';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Faculty from './components/Faculty';
import Footer from './components/Footer';
import Login from './pages/Login';
import Register from './pages/Register';

function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <Courses />
      <Stats />
      <Features />
      <Testimonials />
      <Faculty />
      <Footer />
    </>
  );
}

function App() {
  return (
    <DarkModeProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </Router>
    </DarkModeProvider>
  );
}

export default App;

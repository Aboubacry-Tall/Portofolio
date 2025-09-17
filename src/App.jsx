import React from "react";
import { Routes, Route } from "react-router-dom";
import './App.css'
import Header from './components/Header'
import Body from './components/Body'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={
          <>
            <Header />
            <Body />
            <p className="read-the-docs">
              © 2025 Aboubacry Tall
            </p>
          </>
        } />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </div>
  )
}

export default App

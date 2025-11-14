import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Loans_Financing_Detail from './pages/Loans_Financing_Detail';
import Loans_Financing from './pages/Loans_Financing';
import Partnership from './pages/Partnership';
import ForgotPass from './pages/ForgotPass';
import Resources_Detail from './pages/Resources_Detail';
import Resources from './pages/Resources';
import Form from './pages/Form';
import EstimateForm from './pages/EstimateForm';
import Login from './pages/Login';
import Header from './pages/components/Header';
import Footer from './pages/components/Fotter';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './css/Custom.css';
import ScrollTop from './pages/components/ScrollTop';
import { useSettings } from './context/SettingsContext';

function App() {

  const { settings } = useSettings();

  useEffect(() => {
    const linkElement = document.querySelector('link[rel="icon"]');
    if (linkElement) {
      linkElement.href = `${settings?.favicon}`;
    }
  }, [settings])

  return (
    <Router>
      <Header />
      <ScrollTop />
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/loans-financing-detail/:id" element={<Loans_Financing_Detail />} />
          <Route path="/loans-financing" element={<Loans_Financing />} />
          <Route path="/partnership" element={<Partnership />} />
          <Route path="/resources-detail/:id" element={<Resources_Detail />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/apply-now" element={<Form />} />
          <Route path="/get-an-estimate" element={<EstimateForm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPass />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}
export default App;

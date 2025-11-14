import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';

const Header = () => {
  const { settings, loading, error } = useSettings();
  // console.log(settings);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // optional if you want to show user-specific UI
  const checkUserLoggedIn = async () => {
    try {
      const res = await fetch('https://bankbunny.demo-customproject.com/backend/check-auth', {
        credentials: 'include',
      });

      const data = await res.json();

      if (res.ok && data.status) {
        console.log('User is logged in:', data.user);
        setIsLoggedIn(true); // optional
        // You can store user data in state or context here
      } else {
        console.warn('User is not logged in');
        setIsLoggedIn(false);
      }
    } catch (err) {
      console.error('Error checking auth status:', err);
    }
  };

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 100;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    checkUserLoggedIn();
  }, []);
  return (
    <header className={scrolled ? "sticky" : ""}>
      <div className="menuSec wow fadeInDown" data-wow-duration="2s">
        <div className="container">
          <div className="row align-items-center">
            {/* Logo */}
            <div className="col-md-2 col-sm-6 col-xs-6">
              <Link to="/">
                <img
                  src={settings?.logo || '/images/logo.png'}
                  alt="Logo"
                  style={{ maxWidth: '100%' }}
                />
              </Link>
            </div>
            {/* Menu */}
            <div className="col-md-8 d-none d-md-block">
              <ul id="menu">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/loans-financing">Loans &amp; Financing</Link></li>
                <li><Link to="/resources">Resources</Link></li>
                <li><Link to="/partnership">Partnerships</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>
            {/* Apply Now Button */}
            <div className="col-md-2 col-sm-6 col-xs-6 text-right">
              <div className="header-btn">
                {isLoggedIn ? (
                  <a href="https://bankbunny.demo-customproject.com/backend/user/dashboard" className="theme-btn">
                    <span>Dashboard</span>
                    <img src="/images/btn-arrow.png" alt="Arrow" />
                  </a>
                ) : (
                  <Link to="/login" className="theme-btn">
                    <span>Login</span>
                    <img src="/images/btn-arrow.png" alt="Arrow" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

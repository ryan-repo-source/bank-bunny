import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import axios from 'axios';
import Loader from './Loader';

const Fotter = () => {

  const { settings, loading, error } = useSettings();
  const [footerInfo, setFooterInfo] = useState(null);

  const getFooterInfo = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}get-content/FooterPage`);
      setFooterInfo(res.data.data);
    } catch (error) {
      console.error("Failed to fetch FAQs:", error);
      setFooterInfo([])
    }
  }

  const [formData, setFormData] = useState({
    email: ''
  });

  const [status, setStatus] = useState({ success: null, message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}set-newsletter`, formData);
      setStatus({ success: true, message: 'Message sent successfully!' });
      setFormData({ email: '' });
    } catch (error) {
      setStatus({ success: false, message: 'Failed to send message. Please try again.' });
    }
  };

  useEffect(() => {
    getFooterInfo();
  }, [])

  if (footerInfo === null) {
    return null;
  }

  return (
    <>
      <footer>
        <div className="footerSec">
          <div className="container">
            <div className="row">
              <div className="col-md-4 col-sm-12 wow fadeInLeft" data-wow-duration="2s">
                <div className="ft-logo-info">
                  <Link to="/"><img src={`${settings?.logo}`} alt="logo" /></Link>
                  <p>{footerInfo[0].details}</p>
                </div>
              </div>
              <div className="col-md-2 col-sm-12 wow fadeInRight" data-wow-duration="2s">
                <div className="foot-links">
                  <h5 className="f-head">Useful Links</h5>
                  <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/loans-financing">loans &amp; financing </Link></li>
                    <li><Link to="/resources">resources</Link></li>
                    <li><Link to="/partnership">partnerships</Link></li>
                    <li><Link to="/get-an-estimate">Get An Estimate</Link></li>
                    <li><Link to="/contact">contact us</Link></li>
                    <li><Link to="/login">Login/Sign-up</Link></li>
                  </ul>
                </div>
              </div>
              <div className="col-md-3 col-sm-12 wow fadeInLeft" data-wow-duration="2s">
                <div className="footer-contact">
                  <h5 className="f-head">Contact Info</h5>
                  <ul>
                    <li>
                      <i className="fa-solid fa-location-dot" />
                      <Link to="#"> <span>{settings?.address}</span></Link>
                    </li>
                    <li>
                      <i className="fa-solid fa-envelope" />
                      <Link to={`mailto:${settings?.email}`}><span>{settings?.email}</span></Link>
                    </li>
                    <li>
                      <i className="fa-solid fa-phone" />
                      <Link to={`tel:${settings?.phone}`}> <span>{settings?.phone}</span></Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-md-3 col-sm-12 wow fadeInRight" data-wow-duration="2s">
                <div className="news-letter">
                  <h5 className="f-head">{footerInfo[1].title}</h5>
                  <p>{footerInfo[1].details}</p>
                  <form onSubmit={handleSubmit}>
                    <div className="footer-in">
                      <input type="text" name="email" placeholder="Enter Email...." value={formData.email} onChange={handleChange} required />
                      <button type='submit' className="theme-btn"><span>Subscribe</span> <img src="images/btn-arrow.png" alt="img" /></button>
                    </div>
                  </form>
                  {status.message && (
                    <p className={status.success ? 'success-message' : 'error-message'}>
                      {status.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="footer-btm">
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="copy-txt wow fadeInDown" data-wow-duration="2s">
                    <p>Copyright. 2025 . All Right Reserved</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </>
  )
}

export default Fotter

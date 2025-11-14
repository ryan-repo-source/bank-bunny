import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSettings } from '../context/SettingsContext';
import axios from 'axios';
import Loader from './components/Loader';
import Social from './components/Social';

const Contact = () => {

  const { settings, loading, error } = useSettings();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    service: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      message: formData.message,
      service: formData.service
    };

    try {
      const response = await fetch('https://bankbunny.demo-customproject.com/backend/api/inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        toast.success('Inquiry submitted successfully!');
        setFormData({
          firstName: '',
          lastName: '',
          service: '',
          email: '',
          message: ''
        });
      } else {
        toast.error('Failed to submit inquiry.');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Something went wrong. Please try again.');
    }
  };

  const [contantBanner, setContantBanner] = useState(null);
  const [contactPageContent, setContactPageContent] = useState(null);


  const getContantBanner = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-banner/ContactUsPage`).then(function (res) {
      setContantBanner(res.data.data[0]);
    });
  }

  const getContactPageContent = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-content/ContactUsPage`).then(function (res) {
      setContactPageContent(res.data.data);
    });
  }

  useEffect(() => {
    getContantBanner();
    getContactPageContent();
  }, [])

  if (contantBanner === null || contactPageContent === null) {
    return <Loader />
  }

  return (
    <div>
      <ToastContainer />
      <section className="main_slider innerbanner">
        <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={`${process.env.REACT_APP_SITE_IMAGES}${contantBanner.photo}`} className="img-fluid" alt="..." />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row">
                    <div className="col-xs-12 col-sm-12 col-md-12 align-self-center">
                      <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                        <h1>{contantBanner.title}</h1>
                      </div>
                      <div className="col-xs-12 col-sm-6 col-md-6 align-self-center">
                      </div>
                      <Social />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-sec">
        <div className="container">
          <div className="heading-smart">
            <div className="text-smart-heading">
              <h2>{contactPageContent[0].title}</h2>
              <p className='w-75 m-auto'>{contactPageContent[0].details}</p>
            </div>
          </div>
          <div className="row cont-inner">
            <div className="col-lg-7 col-md-7 col-12 p-0">
              <div className="contact-frm wow fadeInLeft" data-wow-duration="2s">
                <h4 style={{ fontSize: '35px', lineHeight: '1.1' }}>{contactPageContent[1].title}</h4>
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-lg-6">
                      <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-lg-6">
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="service-drop">
                        <div className="select-dropdown">
                          <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            required
                          >
                            <option value="">Select Service</option>
                            <option value="Services">Services</option>
                            <option value="Services1">Services1</option>
                            <option value="Services3">Services3</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-8">
                      <input
                        type="text"
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-lg-4">
                      <button type="submit"><i className="fas fa-paper-plane" /></button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-lg-5 col-md-5 col-12 p-0">
              <div className="ctct-detl right-text-contact wow fadeInRight" data-wow-duration="2s">
                <h4>{contactPageContent[1].details}</h4>
                <ul>
                  <li><img src="images/contacticon2.webp" /></li>
                  <li> <Link to={`tel:${settings?.phone}`}> Tel: {settings?.phone}</Link><br /></li>
                </ul>
                <ul>
                  <li><img src="images/contacticon3.webp" /></li>
                  <li> <Link to={`mailto:${settings?.email}`}>{settings?.email}</Link><br /> </li>
                </ul>
                <ul>
                  <li><img src="images/contacticon1.webp" /></li>
                  <li> <Link to="">{settings?.address}</Link></li>
                </ul>
                <p className='mb-0'><strong className='d-block'>Hours of Operation:</strong> Monday – Friday: 9:00 AM – 6:00 PM <br />Saturday & Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div >
  )
}

export default Contact

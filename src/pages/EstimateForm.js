import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Loader from './components/Loader';
import Social from './components/Social';

const EstimateForm = () => {

  const [formData, setFormData] = useState({
    requested_amount: '',
    use_of_funds: '',
    business_name: '',
    industry: '',
    business_start_date: '',
    business_state: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    heard_about_us: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'https://bankbunny.demo-customproject.com/backend/api/submit-estimate-form',
        formData,
        {
          headers: {
            'Content-Type': 'application/json',
          }
        }
      );
      toast.success('Estimate submitted successfully!We will contact you soon');
      // Reset form after successful submit
      setFormData({
        requested_amount: '',
        use_of_funds: '',
        business_name: '',
        industry: '',
        business_start_date: '',
        business_state: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        heard_about_us: ''
      });
      console.log(response.data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to submit estimate');
    }
  };

  const [estimateBanner, setEstimateBanner] = useState(null);
  const [estimatePage, setEstimatePage] = useState(null);

  const getEstimateBanner = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-banner/GetAnEstimatePage`).then(function (res) {
      setEstimateBanner(res.data.data[0]);
    })
  }

  const getEstimatePage = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-content/EstimatePage`).then(function (res) {
      setEstimatePage(res.data.data);
    })
  }

  useEffect(() => {
    getEstimateBanner();
    getEstimatePage();
  }, [])

  if (estimateBanner === null || estimatePage === null) {
    return <Loader />
  }

  return (
    <div>
      <section className="main_slider innerbanner">
        <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={`${process.env.REACT_APP_SITE_IMAGES}${estimateBanner.photo}`} className="img-fluid" alt="..." />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row">
                    <div className="col-xs-12 col-sm-12 col-md-12 align-self-center">
                      <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                        <h1>{estimateBanner.title}</h1>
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
      <section className="estaimate-wrap">
        <div className="container">
          <div className='row'>
            <div className='col-lg-8 offset-2'>
              <div className='estimate-fold'>
                <h2 className="text-center mb-2">{estimatePage[0].title}</h2>
                <p className="text-center mb-5 w-75 m-auto">{estimatePage[0].details}</p>
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Requested Amount ($)</label>
                      <input
                        type="number"
                        name="requested_amount"
                        value={formData.requested_amount}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter amount"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Use of Funds</label>
                      <select
                        name="use_of_funds"
                        value={formData.use_of_funds}
                        onChange={handleChange}
                        className="form-select"
                      >
                        <option disabled value="">-- Select --</option>
                        <option>Purchase Equipment</option>
                        <option>Hire Additional Employees</option>
                        <option>Expand or Renovate</option>
                        <option>Cover Payroll</option>
                        <option>Pay Taxes</option>
                        <option>Make Repairs</option>
                        <option>Stabilize Cash Flow</option>
                        <option>Build up Emergency Fund</option>
                        <option>Consolidate Debt</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Business Name</label>
                      <input
                        type="text"
                        name="business_name"
                        value={formData.business_name}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter business name"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Industry</label>
                      <select
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        className="form-select"
                      >
                        <option disabled value="">-- Select Industry --</option>
                        <option>Automotive</option>
                        <option>Food/Hospitality/Restaurant</option>
                        <option>Business and Information Services</option>
                        <option>Construction</option>
                        <option>Utilities</option>
                        <option>Contracting</option>
                        <option>Personal Services</option>
                        <option>Healthcare</option>
                        <option>Health Services</option>
                        <option>Education</option>
                        <option>Real Estate and Housing</option>
                        <option>Entertainment</option>
                        <option>Safety, Security and Legal</option>
                        <option>Technology</option>
                        <option>Transportation</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Business Start Date</label>
                      <input
                        type="date"
                        name="business_start_date"
                        value={formData.business_start_date}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">State Business is Located</label>
                      <input
                        type="text"
                        name="business_state"
                        value={formData.business_state}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter state"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter first name"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter last name"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter email"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Mobile / Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter phone number"
                      />
                    </div>

                    <div className="col-md-12 mb-4">
                      <label className="form-label">How did you hear about us?</label>
                      <select
                        name="heard_about_us"
                        value={formData.heard_about_us}
                        onChange={handleChange}
                        className="form-select"
                      >
                        <option disabled value="">-- Select --</option>
                        <option>Google</option>
                        <option>Email</option>
                        <option>Radio</option>
                        <option>Facebook</option>
                        <option>Instagram</option>
                        <option>Social Media Other</option>
                        <option>Referral</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="col-md-12">
                      <button type="submit" className="btn btn-primary">Submit</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default EstimateForm

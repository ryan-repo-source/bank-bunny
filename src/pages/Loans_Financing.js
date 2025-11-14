import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loader from './components/Loader';
import { useSettings } from '../context/SettingsContext';
import Social from './components/Social';

const Loans_Financing = () => {

  const { renderHTML } = useSettings();

  const [loanBanner, setLoanBanner] = useState(null);
  const [loanContent, setLoanContent] = useState(null);


  const getLoanBanner = () => {
    axios.get(`${process.env.REACT_APP_API_URL}get-banner/Loans&Financing`).then(function (res) {
      setLoanBanner(res.data.data)
    });
  }

  const getLoanContent = () => {
    axios.get(`${process.env.REACT_APP_API_URL}get-loans`).then(function (res) {
      setLoanContent(res.data.data)
    });
  }

  useEffect(() => {
    getLoanBanner();
    getLoanContent();
  }, [])

  if (loanBanner === null || loanContent === null) {
    return <Loader />
  }

  return (
    <div>
      <section className="main_slider innerbanner">
        <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={`${process.env.REACT_APP_SITE_IMAGES}${loanBanner[0].photo}`} className="img-fluid" alt="..." />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row">
                    <div className="col-xs-12 col-sm-12 col-md-12 align-self-center">
                      <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                        <h1>{loanBanner[0].title}</h1>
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
      <section>
        <div className="innerservices">
          <div className="container">
            {loanContent.map((items) => {
              return <div className="row">
                <div className="col-md-5 col-lg-5 col-12">
                  <div className="img-innerservices">
                    <img src={`${process.env.REACT_APP_SITE_IMAGES}${items.photo}`} alt="img" />
                  </div>
                </div>
                <div className="col-md-7 col-lg-7 col-12">
                  <div className="maindv-textnnerservices">
                    <div className="textinnerservices">
                      <h2>{items.title}</h2>
                      <p>{items.short_description}</p>
                      {renderHTML(items.details)}
                      <div className="innerserv-btn">
                        <Link to={`/loans-financing-detail/${items.id}`} className="theme-btn" tabIndex={-1}><span>More Detail</span>
                          <img src="images/btn-arrow.png" alt="img" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            })}
          </div>
        </div>
      </section>
    </div>

  )
}

export default Loans_Financing

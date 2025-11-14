import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loader from './components/Loader';
import { useSettings } from '../context/SettingsContext';
import Social from './components/Social';

const About = () => {

    const { renderHTML } = useSettings();

    const [AbtBanner, setAbtBanner] = useState(null);
    const [AbtContent, setAbtContent] = useState(null);


    const getAbtBanner = () => {
        axios.get(`${process.env.REACT_APP_API_URL}get-banner/AboutUsPage`).then(function (res) {
            setAbtBanner(res.data.data);
        });
    }

    const getAbtContent = () => {
        axios.get(`${process.env.REACT_APP_API_URL}get-content/AboutUsPage`).then(function (res) {
            setAbtContent(res.data.data);
        });
    }

    useEffect(() => {
        getAbtBanner();
        getAbtContent();
    }, []);

    if (AbtBanner === null || AbtContent === null) {
        return <Loader />
    }

    return (
        <div>
            <section className="main_slider innerbanner">
                <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src={`${process.env.REACT_APP_SITE_IMAGES}${AbtBanner[0].photo}`} className="img-fluid" alt="..." />
                            <div className="carousel-caption">
                                <div className="container">
                                    <div className="row">
                                        <div className="col-xs-12 col-sm-12 col-md-12 align-self-center">
                                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                                <h1>{AbtBanner[0].title}</h1>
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
                <div className="aboutus innerabout-main">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-10 col-lg-10 col-12">
                                <div className="about-main">
                                    <div className="img-aboutus">
                                        <img src={`${process.env.REACT_APP_SITE_IMAGES}${AbtContent[0].image}`} alt="img" />
                                    </div>
                                    <div className="text-about">
                                        <h2 style={{ fontSize: '50px' }}>{AbtContent[0].title}</h2>
                                        {renderHTML(AbtContent[0].details)}
                                        <h3>{AbtContent[1].title}</h3>
                                        <p>{AbtContent[1].details}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-9 col-lg-9 col-12">
                                <div className="mission-txt abt_pgg">
                                    <h2>{AbtContent[2].title}</h2>
                                    {AbtContent[2].details}
                                    <h2 className='text-center'>{AbtContent[3].title}</h2>
                                    {renderHTML(AbtContent[3].details)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
            <section>
                <div className="logos-sec" style={{ backgroundColor: "#fff" }}>
                    <div className="container">
                        <div className="row">
                            <div className="heading-smart">
                                <div className="text-smart-heading">
                                    <h2>{AbtContent[4].title}</h2>
                                    <p className='w-75 m-auto'>{AbtContent[4].details}</p>
                                </div>
                                <ul className='theme_btns'>
                                    <li><Link to="/get-an-estimate" className="theme-btn"><span>Get A Free Estimate</span> <img src="images/btn-arrow.png" alt="img" /></Link></li>
                                    <li><Link to="/apply-now" className="theme-btn"><span>Apply Now</span> <img src="images/btn-arrow.png" alt="img" /></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About

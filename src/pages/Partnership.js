import React, { useEffect, useState } from 'react';
import Slider from "react-slick";
import { Link } from 'react-router-dom';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from 'axios';
import Loader from './components/Loader';
import Social from './components/Social';

const Partnership = () => {

    const logo_slider = {
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 0,
        speed: 8000,
        pauseOnHover: true,
        arrows: false,
        cssEase: 'linear',
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: false
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            }
        ]
    };

    const partnership_slider = {
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 0,
        speed: 8000,
        pauseOnHover: true,
        rtl: true,
        arrows: false,
        cssEase: 'linear',
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: false
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            }
        ]
    };


    const [partBanner, setPartBanner] = useState(null);
    const [partContent, setPartContent] = useState(null);
    const [partLogo, setPartLogo] = useState(null);

    const getPartBanner = async () => {
        await axios.get(`${process.env.REACT_APP_API_URL}get-banner/PartnershipsPage`).then(function (res) {
            setPartBanner(res.data.data);
        })
    }

    const getPartContent = async () => {
        await axios.get(`${process.env.REACT_APP_API_URL}get-content/PartnershipsPage`).then(function (res) {
            setPartContent(res.data.data);
        })
    }

    const getPartLogo = async () => {
        await axios.get(`${process.env.REACT_APP_API_URL}get-partnerships`).then(function (res) {
            setPartLogo(res.data.data);
        })
    }

    useEffect(() => {
        getPartBanner();
        getPartContent();
        getPartLogo();
    }, []);

    if (partBanner === null || partContent === null || partLogo === null) {
        return <Loader />
    }

    return (
        <div>
            <section className="main_slider innerbanner">
                <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src={`${process.env.REACT_APP_SITE_IMAGES}${partBanner[0].photo}`} className="img-fluid" alt="..." />
                            <div className="carousel-caption">
                                <div className="container">
                                    <div className="row">
                                        <div className="col-xs-12 col-sm-12 col-md-12 align-self-center">
                                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                                <h1>{partBanner[0].title}</h1>
                                            </div>
                                            <div className="col-xs-12 col-sm-6 col-md-6 align-self-center"></div>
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
                <div className="logos-sec innerpartnership">
                    <div className="container">
                        <div className="row">
                            <div className="heading-smart">
                                <div className="text-smart-heading">
                                    <h2>{partContent[0].title}</h2>
                                    <p>{partContent[0].details}</p>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-12 col-lg-12 col-12">
                                <div className="logos-sec-img">
                                    <Slider {...logo_slider}>
                                        {partLogo.map((item) => {
                                            return <div>
                                                <img src={`${process.env.REACT_APP_SITE_IMAGES}${item.photo}`} alt="img" />
                                            </div>
                                        })}
                                    </Slider>
                                </div>
                            </div>
                        </div>
                        <div className="row mt-5">
                            <div className="col-md-12 col-lg-12 col-12">
                                <div className="logos-sec-img">
                                    <Slider {...partnership_slider}>
                                        {partLogo.map((item) => {
                                            return <div>
                                                <img src={`${process.env.REACT_APP_SITE_IMAGES}${item.photo}`} alt="img" />
                                            </div>
                                        })}
                                    </Slider>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>

    )
}

export default Partnership

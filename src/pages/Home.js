import React, { useState, useEffect } from 'react';
import Slider from "react-slick";
import { Link } from 'react-router-dom';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Faqs from './components/Faqs';
import axios from 'axios';
import Loader from './components/Loader';
import { useSettings } from '../context/SettingsContext';
import Social from './components/Social';


const Home = () => {

  const { renderHTML } = useSettings();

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

  const testimonial_slider = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  // const [percent, setPercent] = useState(0);
  // useEffect(() => {
  //   let interval = null;
  //   interval = setInterval(() => {
  //     setPercent(prev => {
  //       if (prev >= 100) {
  //         clearInterval(interval);
  //         return 100;
  //       }
  //       return prev + 1;
  //     });
  //   }, 20);
  //   return () => clearInterval(interval);
  // }, []);

  const [banner, setBanner] = useState(null);
  const [pageContent, setPageContent] = useState(null);
  const [bannerCont, setBannerCont] = useState(null);
  const [loans, setLoans] = useState(null);
  const [testi, setTesti] = useState(null);
  const [blogs, setBlogs] = useState(null);
  const [partLogo, setPartLogo] = useState(null);

  const getBanner = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-banner/HomePage`).then(function (res) {
      setBanner(res.data.data)
    })
  }

  const getbannerCont = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-banners`).then(function (res) {
      setBannerCont(res.data.data);
    })
  }

  const getPageContent = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-content/Homepage`).then(function (res) {
      setPageContent(res.data.data)
    })
  }
  const getLoans = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-loans`).then(function (res) {
      setLoans(res.data.data)
    })
  }
  const getTesti = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-testimonials`).then(function (res) {
      setTesti(res.data.data)
    })
  }

  const getBlogs = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-blogs`).then(function (res) {
      setBlogs(res.data.data);
    });
  }

  const getPartLogo = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-partnerships`).then(function (res) {
      setPartLogo(res.data.data);
    })
  }

  useEffect(() => {
    getBanner();
    getPageContent();
    getbannerCont();
    getLoans();
    getTesti();
    getBlogs();
    getPartLogo();
  }, [])

  if (banner === null || pageContent === null || bannerCont === null || loans === null || testi === null || blogs === null || partLogo === null) {
    return <Loader />
  }

  return (
    <>
      <section className="main_slider">
        <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={`${process.env.REACT_APP_SITE_IMAGES}${banner[0].photo}`} className="img-fluid" alt={bannerCont[0].title} />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row">
                    <div className="col-12 align-self-center">
                      <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                        <h1>{bannerCont[0].title}</h1>
                        <p>{bannerCont[0].details}</p>
                        <Link to="/about" className="theme-btn" tabIndex={-1}>
                          <span>More Detail</span>
                          <img src="images/btn-arrow.png" alt="Arrow icon" />
                        </Link>
                      </div>
                    </div>
                    <Social />
                    <div className="no-slider-box">
                      <div className="nike-zoom-progress-barchg">
                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            role="progressbar"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            aria-valuenow="100"
                            style={{ width: `100%` }}
                          />
                        </div>
                        <div className="nike-zoom-silder-number">
                          <div className="slide_counter">
                            {/* <h2><span className="start_number">01</span><span className="end_number"> / 01</span></h2>*/}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="aboutus">
          <div className="container">
            <div className="row">
              <div className="col-md-10 col-lg-10 col-12">
                <div className="about-main">
                  <div className="img-aboutus">
                    <img src={`${process.env.REACT_APP_SITE_IMAGES}${pageContent[0].image}`} alt="img" />
                  </div>
                  <div className="text-about wow slideInRight" data-wow-duration="2s">
                    <h2>{pageContent[0].title}</h2>
                    {renderHTML(pageContent[0].details)}
                    <h3>{pageContent[1].title}</h3>
                    <p>{pageContent[1].details}</p>
                    <Link to="/about" className="theme-btn" tabIndex={-1}><span>More Detail</span> <img src="images/btn-arrow.png" alt="img" /></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="smart-sec">
          <div className="container">
            <div className="row">
              <div className="heading-smart wow fadeInDown" data-wow-duration="2s">
                <div className="text-smart-heading">
                  <h2>{pageContent[2].title}</h2>
                  <p>{pageContent[2].details}</p>
                </div>
              </div>
            </div>
            <div className="row">
              {loans.map((items) => {
                return <div className="col-md-3 col-lg-3 col-12">
                  <div className="smart-box wow slideInLeft" data-wow-duration="5s">
                    <div className="img-smart">
                      <img src={`${process.env.REACT_APP_SITE_IMAGES}${items.photo}`} alt="img" />
                    </div>
                    <div className="text-smart">
                      <span className="tag">duis smit</span>
                      <h3>{items.title}</h3>
                      <p>{items.short_description}</p>
                      <Link to={`/loans-financing-detail/${items.id}`} className="theme-btn" tabIndex={-1}><span>More Detail</span> <img src="images/btn-arrow.png" alt="img" /></Link>
                    </div>
                  </div>
                </div>
              })}
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="breaking">
          <div className="container">
            <div className="row">
              <div className="col-md-5 col-lg-5 col-12">
                <div className="text-breaking wow slideInLeft" data-wow-duration="2s">
                  <h2>{pageContent[3].title}</h2>
                  <p>{pageContent[3].details}</p>
                  <ul>
                    <li><p>01</p></li>
                    <li><span>{pageContent[9].title}</span>{pageContent[9].details}</li>
                  </ul>
                  <ul>
                    <li><p>02</p></li>
                    <li><span>{pageContent[10].title}</span>{pageContent[10].details}</li>
                  </ul>
                  <ul className="breaking-lst">
                    <li><p>03</p></li>
                    <li><span>{pageContent[11].title}</span>{pageContent[11].details}</li>
                  </ul>
                  <Link to="/about" className="theme-btn" tabIndex={-1}><span>More Detail</span> <img src="images/btn-arrow.png" alt="img" /></Link>
                </div>
              </div>
              <div className="col-md-7 col-lg-7 col-12">
                <div className="img-breaking wow slideInRight" data-wow-duration="2s">
                  <img src={`${process.env.REACT_APP_SITE_IMAGES}${pageContent[4].image}`} alt="img" />
                  <ul>
                    <li><h5 className="fw-bold"><span class="text-dark">{pageContent[4].title}</span></h5></li>
                    <li>{renderHTML(pageContent[4].details)}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="logos-sec">
          <div className="container">
            <div className="row">
              <div className="heading-smart">
                <div className="text-smart-heading">
                  <h2>{pageContent[5].title}</h2>
                  <p>{pageContent[5].details}</p>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-12 col-lg-12 col-12">
                <div className="logos-sec-img">
                  <Slider {...logo_slider}>
                    {partLogo.map((itm) => {
                      return <div>
                        <img src={`${process.env.REACT_APP_SITE_IMAGES}${itm.photo}`} alt="img" />
                      </div>
                    })}
                  </Slider>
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
      <section className="testimonial">
        <div className="container">
          <div className="row">
            <div className="heading-smart">
              <div className="text-smart-heading">
                <h2>{pageContent[6].title}</h2>
                <p className='w-75 m-auto'>{pageContent[6].details}</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <Slider {...testimonial_slider}>
                {testi.map((itm) => {
                  return <div>
                    <div className="client-box">
                      <img src={`${process.env.REACT_APP_SITE_IMAGES}${itm.image}`} alt="images" />
                      <ul>
                        <li>
                          <h5>{itm.name}</h5>
                          <h6>{itm.designation}</h6>
                        </li>
                        <li>
                          <div className="d-flex">
                            <i className="fas fa-star" />
                            <i className="fas fa-star" />
                            <i className="fas fa-star" />
                            <i className="fas fa-star" />
                            <i className="fas fa-star" />
                          </div>
                        </li>
                      </ul>
                      <div className="test-quotes-img">
                        <img src="images/quotes.png" alt="img" />
                      </div>
                      <p>{itm.comments}</p>
                    </div>
                  </div>
                })}
              </Slider>
            </div>
          </div>
        </div>
      </section>
      <section>
        <section className="blog">
          <div className="container">
            <div className="row">
              <div className="heading-smart">
                <div className="text-smart-heading">
                  <h2>{pageContent[7].title}</h2>
                  <p>{pageContent[7].details}</p>
                </div>
              </div>
            </div>
            <div className="row">
              {blogs.slice(0, 3).map((b_itm) => {
                return <div className="col-lg-4 col-md-4 colLeft wow fadeInLeftBig" data-wow-duration="2s">
                  <div className="postBox">
                    <div className="postImg">
                      <Link to={`/resources-detail/${b_itm.id}`}> <img src={`${process.env.REACT_APP_SITE_IMAGES}${b_itm.photo}`} alt={b_itm.title} /></Link>
                    </div>
                    <div className="postext">
                      <h5>{b_itm.title}</h5>
                      <p>{renderHTML(b_itm.details)}</p>
                      <div className="lst-dt">
                        <div className="user">
                          <span><i className="fas fa-user" /></span>
                          <h6>By Admin</h6>
                        </div>
                        <div className="listing">
                          <ul>
                            <li>
                              <Link to="#"><i className="fa fa-share-alt" aria-hidden="true" /></Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              })}
            </div>
          </div>
        </section>
      </section>
      <section className="travel-ins-page-sec pt-8 pb-8">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 ">
              <div className="faq_heading">
                <h2>{pageContent[8].title}</h2>
              </div>
            </div>
            <div className="col-xs-12">
              <Faqs />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home;

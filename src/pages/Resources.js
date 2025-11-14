import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Faqs from './components/Faqs';
import axios from 'axios';
import Loader from './components/Loader';
import { useSettings } from '../context/SettingsContext';
import Social from './components/Social';

const Resources = () => {

  const { renderHTML } = useSettings();

  const [resBanner, setResBanner] = useState(null);
  const [blogs, setBlogs] = useState(null);
  const [resPage, setResPage] = useState(null);

  const getResBanner = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-banner/ResourcesPage`).then(function (res) {
      setResBanner(res.data.data[0]);
    });
  }

  const getBlogs = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-blogs`).then(function (res) {
      setBlogs(res.data.data);
    });
  }

  const getResPage = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-content/ResourcesPage`).then(function (res) {
      setResPage(res.data.data);
    });
  }

  useEffect(() => {
    getResBanner();
    getBlogs();
    getResPage();
  }, [])

  if (resBanner === null || blogs === null || resPage === null) {
    return <Loader />
  }

  return (
    <>
      <section className="main_slider innerbanner">
        <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={`${process.env.REACT_APP_SITE_IMAGES}${resBanner.photo}`} className="img-fluid" alt="..." />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row">
                    <div className="col-xs-12 col-sm-12 col-md-12 align-self-center">
                      <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                        <h1>{resBanner.title}</h1>
                        <p>{resPage[0].details}</p>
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
      <section className="travel-ins-page-sec pt-8 pb-8" style={{ paddingTop: '100px' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 ">
              <div className="faq_heading">
                <h2>{resPage[1].title}</h2>
                <p className='text-center' style={{ marginBottom: '30px', marginTop: '-20px' }}>{resPage[1].details}</p>
              </div>
            </div>
            <div className="col-xs-12">
              <Faqs />
            </div>
          </div>
        </div>
      </section>
      <section className="blog resource-pg-sec">
        <div className="container">
          <div className="heading-smart">
            <div className="text-smart-heading">
              <h2>{resPage[2].title}</h2>
              <p className='w-75 m-auto'>{resPage[2].details}</p>
            </div>
          </div>
          <div className="row ">
            {blogs.map((itm) => {
              return <div className="col-lg-4 col-md-4 colLeft wow fadeInLeftBig" data-wow-duration="2s">
                <div className="postBox">
                  <div className="postImg">
                    <Link to={`/resources-detail/${itm.id}`}><img src={`${process.env.REACT_APP_SITE_IMAGES}${itm.photo}`} alt="Post Img" /></Link>
                  </div>
                  <div className="postext">
                    <h5>{itm.title}</h5>
                    <p>{renderHTML(itm.details)}</p>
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
    </>
  )
}

export default Resources

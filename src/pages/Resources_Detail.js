import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Social from './components/Social';
import axios from 'axios';
import Loader from './components/Loader';
import { useSettings } from '../context/SettingsContext';
const Resources_Detail = () => {

  const { id } = useParams();
  const { renderHTML } = useSettings();
  const [blogsDetail, setBlogsDetail] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [resBannerDetail, setResBannerDetail] = useState(null);

  const getBlogDetail = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}get-blogs/${id}`)
      setBlogsDetail(res.data.data);
    } catch (error) {
      console.error('Error fetching loan details:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const getResBannerDetail = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-banner/ResourcesDetailPage`).then(function (res) {
      setResBannerDetail(res.data.data[0]);
    });
  }

  useEffect(() => {
    getBlogDetail();
    getResBannerDetail();
  }, [id])

  if (isLoading || resBannerDetail === null) {
    return <Loader />;
  }

  return (
    <div>
      <section className="main_slider innerbanner">
        <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={`${process.env.REACT_APP_SITE_IMAGES}${resBannerDetail.photo}`} className="img-fluid" alt="..." />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row">
                    <div className="col-xs-12 col-sm-12 col-md-12 align-self-center">
                      <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                        <h1>{resBannerDetail.title}</h1>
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
        <div className="financing-detail">
          <div className="container">
            <div className="row">
              <div className="col-md-12 col-lg-12 col-12">
                <div className="financing-detail-img">
                  <img src={`${process.env.REACT_APP_SITE_IMAGES}${blogsDetail?.photo}`} alt="img" />
                </div>
                <div className="resources-text">
                  <ul>
                    <li><h2>{blogsDetail?.title}</h2></li>
                    <li>
                      <div className="resource-detail-icons">
                        <i className="fa fa-share-alt" aria-hidden="true" />
                        <i className="fa-regular fa-heart" />
                      </div>
                    </li>
                  </ul>
                  {renderHTML(blogsDetail?.details)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

  )
}

export default Resources_Detail

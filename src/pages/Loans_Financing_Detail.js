import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Social from './components/Social';
import axios from 'axios';
import Loader from './components/Loader';
import { useSettings } from '../context/SettingsContext';

const Loans_Financing_Detail = () => {

  const { id } = useParams();
  const { renderHTML } = useSettings();
  const [loansDetail, setLoansDetail] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [loanPageContent, setLoanPageContent] = useState(null);

  const getLoansDetail = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}get-loans/${id}`);
      setLoansDetail(res.data.data);
    } catch (error) {
      console.error('Error fetching loan details:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const GetLoanPageContent = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-banner/LoanFinancingDetailPage`).then(function (res) {
      setLoanPageContent(res.data.data);
    });
  }

  useEffect(() => {
    getLoansDetail();
    GetLoanPageContent();
  }, [id]);

  if (isLoading || loanPageContent === null) {
    return <Loader />;
  }

  return (
    <div>
      <section className="main_slider innerbanner">
        <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={`${process.env.REACT_APP_SITE_IMAGES}${loanPageContent[0].photo}`} className="img-fluid" alt={loanPageContent[0].title} />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row">
                    <div className="col-xs-12 col-sm-12 col-md-12 align-self-center">
                      <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                        <h1>{loanPageContent[0].title}</h1>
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
                  <img src={`${process.env.REACT_APP_SITE_IMAGES}${loansDetail?.photo}`} alt="img" />
                </div>
                <div className="financing-text">
                  <h3>{loansDetail?.title}</h3>
                  {renderHTML(loansDetail?.details)}
                  <p>{loansDetail?.short_description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

  )
}

export default Loans_Financing_Detail

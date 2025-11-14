import React from 'react'
import { Link } from 'react-router-dom'
import Social from './components/Social'

const Apply_now = () => {
    return (
        <>
            <section className="main_slider innerbanner">
                <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src="images/innerbanner.jpg" className="img-fluid" alt="..." />
                            <div className="carousel-caption">
                                <div className="container">
                                    <div className="row">
                                        <div className="col-xs-12 col-sm-12 col-md-12 align-self-center">
                                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                                <h1>Apply Now</h1>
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
            <section className='apply_now_secc'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-12'>
                            <h2>Apply Now</h2>
                            <p>Ready for quick, straightforward funding? Complete the easy Bank Bunny application form and receive a response within 24 hours. Take the first step toward empowering your business with hassle-free, unsecured capital solutions.</p>
                            <form>
                                <div className='row'>
                                    <div className='col-lg-4 col-md-12'>
                                        <label htmlFor="fullname">Full Name *</label>
                                        <input type="text" id="fullname" name="fullname" required />
                                    </div>
                                    <div className='col-lg-4 col-md-12'>
                                        <label htmlFor="email">Email Address *</label>
                                        <input type="email" id="email" name="email" required />
                                    </div>
                                    <div className='col-lg-4 col-md-12'>
                                        <label htmlFor="phone">Phone Number *</label>
                                        <input type="tel" id="phone" name="phone" required />
                                    </div>
                                    <div className='col-lg-6 col-md-12'>
                                        <label htmlFor="loanAmount">Loan Amount (in USD) *</label>
                                        <input type="number" id="loanAmount" name="loanAmount" min={1000} step={100} required />
                                    </div>
                                    <div className='col-lg-6 col-md-12'>
                                        <label htmlFor="loanPurpose">Purpose of Loan *</label>
                                        <select id="loanPurpose" name="loanPurpose" required>
                                            <option value>-- Select --</option>
                                            <option value="personal">Personal</option>
                                            <option value="business">Business</option>
                                            <option value="education">Education</option>
                                            <option value="home">Home Improvement</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <label htmlFor="message">Additional Information</label>
                                <textarea id="message" name="message" rows={4} placeholder="Optional" defaultValue={""} />
                                <button type="submit" className="btn-submit">Submit Application</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Apply_now
import React from 'react'
import Social from './components/Social'

const Estimate = () => {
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
                                                <h1>Get An Estimate</h1>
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

            <section className="funding-sec">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                            <div className="funding-heading">
                                <h2>Get an Estimate</h2>
                                <p>Unsure about the funding amount your business might qualify for? Fill out our quick estimate
                                    form, and one of our funding specialists will provide a personalized estimate tailored to
                                    your business needs.
                                </p>
                            </div>
                            <div className="funding-form">
                                <form action="#">
                                    <div className="row">
                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
                                            <div className="funding-input-main">
                                                <div className="funding-input">
                                                    <input type="text" name="user-name" id="user-name" placeholder="Full Name" required />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
                                            <div className="funding-input-main">
                                                <div className="funding-input">
                                                    <input type="email" name="user-email" id="user-email" placeholder="Email Address" required />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
                                            <div className="funding-input-main">
                                                <div className="funding-input">
                                                    <input type="number" name="user-phone" id="user-phone" placeholder="Phone Number" required />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
                                            <div className="funding-input-main">
                                                <div className="funding-input">
                                                    <select name="business-type" id="business-type">
                                                        <option value="business-type-opt">
                                                            -- Select Service --
                                                        </option>
                                                        <option value="business-type-opt">
                                                            Service 1
                                                        </option>
                                                        <option value="business-type-opt">
                                                            Service 2
                                                        </option>
                                                        <option value="business-type-opt">
                                                            Service 3
                                                        </option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
                                            <div className="funding-input-main">
                                                <div className="funding-input">
                                                    <select name="business-type" id="business-type">
                                                        <option value="business-type-opt">
                                                            Budget Range:
                                                        </option>
                                                        <option value="business-type-opt">
                                                            Below $1000
                                                        </option>
                                                        <option value="business-type-opt">
                                                            $1000 - $5000
                                                        </option>
                                                        <option value="business-type-opt">
                                                            Above $5000
                                                        </option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
                                            <div className="funding-input-main">
                                                <div className="funding-input">
                                                    <input type="number" name="user-years-in-operation" id="user-years-in-operation" placeholder="Duration (Years)" required />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                                            <div className="funding-input-main">
                                                <div className="funding-input">
                                                    <textarea name id placeholder="Project Description:" defaultValue={""} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                                                <button type="submit">Submit</button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Estimate
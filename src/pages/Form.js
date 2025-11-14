import React, { useState, useRef, useEffect } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Loader from './components/Loader';
import Social from './components/Social';

const Form = () => {
  const [ownership, setOwnership] = useState('');

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [formData, setFormData] = useState({
    businessName: '',
    dba: '',
    userId: '',
    businessAddress: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',
    email: '',
    taxId: '',
    startDate: '',
    website: '',
    requiredAmount: '',
    loanStatus: '',
    currentBalance: '',

    // Step 2 fields
    entity: '',
    industry: '',
    ownerFirstName: '',
    ownerLastName: '',
    cellPhone: ['', '', ''], // for phone1, phone2, phone3
    homeAddress: '',
    streetAddress: '',
    owner_city: '',
    owner_state: '',
    owner_zipCode: '',
    dob: '',
    ssn: '',
    ownership: '',
    owner2Phone: '',
    owner2Email: '',
    owner2Ownership: '',
    acceptedTerms: false,
    signatureData: '',

  });

  const checkUserID = async () => {
    try {
      const res = await fetch('https://bankbunny.demo-customproject.com/backend/check-auth', {
        credentials: 'include',
      });

      const data = await res.json();

      if (res.ok && data.status) {
        console.log('User is logged in:', data.user);
        setIsLoggedIn(true);
        setFormData((prevData) => ({
          ...prevData,
          userId: data.user.id
        }));
      } else {
        console.warn('User is not logged in');
        setIsLoggedIn(false);
      }
    } catch (err) {
      console.error('Error checking auth status:', err);
    }
  };
  useEffect(() => {
    checkUserID();
  }, []);
  //File handling in the third step
  const showOwner2Fields = () => {
    const value = parseFloat(ownership);
    return !isNaN(value) && value <= 49;
  };
  const [files, setFiles] = useState([]);
  const [filesSecond, setFilesSecond] = useState([]);
  const [hasThirdAccount, setHasThirdAccount] = useState('');

  const handleFileChange = (e, setFilesFn) => {
    setFilesFn(Array.from(e.target.files));
  };

  const handleThirdAccountChange = (e) => {
    setHasThirdAccount(e.target.value);
  };

  const handlePhoneChange = (e, index) => {
    const value = e.target.value;
    const updated = [...formData.cellPhone];
    updated[index] = value;
    setFormData({ ...formData, cellPhone: updated });
  };

  const moveToNext = (e, nextId) => {
    if (e.target.value.length >= e.target.maxLength) {
      const nextInput = document.getElementById(nextId);
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const [loanStatus, setLoanStatus] = useState('');
  const handleLoanStatusChange = (e) => {
    setLoanStatus(e.target.value);
  };
  const [currentStep, setCurrentStep] = useState(1);
  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  const sigRef = useRef(null);
  const clear = () => {
    sigRef.current.clear();
  };

  const save = () => {
    // const dataURL = sigRef.current.toDataURL();
    // console.log("Signature Image: ", dataURL);
    if (sigRef.current && !sigRef.current.isEmpty()) {
      const dataURL = sigRef.current.toDataURL("image/png");
      setFormData(prev => ({
        ...prev,
        signatureData: dataURL,
      }));
      console.log("Signature saved without trimming.");
    } else {
      alert("Please draw your signature before saving.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // If still no signature, show error
    if (!sigRef.current || sigRef.current.isEmpty()) {
      alert("Please provide your signature before submitting.");
      return;
    }

    const signatureDataURL = sigRef.current.toDataURL("image/png");

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      // For phone array
      if (key === "cellPhone" && Array.isArray(value)) {
        data.append(key, value.join("-"));
      } else {
        data.append(key, value);
      }
    });

    data.append("signatureData", signatureDataURL);


    // Append uploaded files
    files.forEach(file => {
      data.append("bankStatements[]", file);
    });

    if (hasThirdAccount === "Yes") {
      filesSecond.forEach(file => {
        data.append("thirdAccountStatements[]", file);
      });
    }

    try {
      const response = await fetch("https://bankbunny.demo-customproject.com/backend/api/submit-loan-request", {
        method: "POST",
        body: data,
      });

      if (response.ok) {
        const result = await response.json();
        alert("Form submitted successfully!");

        window.location.href = "https://bankbunny.demo-customproject.com/backend/user/dashboard";
        console.log(result);
      } else {
        const error = await response.json();
        console.error("Server error:", error);
        alert("Submission failed.");
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("An error occurred. Please try again.");
    }
  };

  const [applyBanner, setApplyBanner] = useState(null);
  const [applyContent, setApplyContent] = useState(null);


  const getApplyBanner = () => {
    axios.get(`${process.env.REACT_APP_API_URL}get-banner/ApplyNowpage`).then(function (res) {
      setApplyBanner(res.data.data);
    });
  }

  const getApplyContent = () => {
    axios.get(`${process.env.REACT_APP_API_URL}get-content/ApplyNowPage`).then(function (res) {
      setApplyContent(res.data.data);
    });
  }

  useEffect(() => {
    getApplyBanner();
    getApplyContent();
  }, [])

  if (applyBanner === null || applyContent === null) {
    return <Loader />
  }

  return (
    <>
      <section className="main_slider innerbanner">
        <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={`${process.env.REACT_APP_SITE_IMAGES}${applyBanner[0].photo}`} className="img-fluid" alt="..." />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row">
                    <div className="col-xs-12 col-sm-12 col-md-12 align-self-center">
                      <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                        <h1>{applyBanner[0].title}</h1>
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

      <section className="step-form-sec">
        <div className="container">
          <div className="row">
            <div className="col-md-8 col-lg-10 col-12">
              <div className="form-top-logo">
                {/* <img src={`${process.env.REACT_APP_SITE_IMAGES}${applyContent[0].image}`} alt="img" /> */}
                <h2 className='text-center mb-2'>{applyContent[0].title}</h2>
                <p className='w-75 m-auto mb-5'>{applyContent[0].details}</p>
              </div>
              <div className="main-form-box">
                <div className="step-form">
                  <div className="progress-wrapper">
                    <div className="progress-bar-bg">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${(currentStep / 3) * 100}%` }}
                      />
                    </div>
                    <div className="progress-labels">
                      <span className={currentStep >= 1 ? 'active' : ''}>Step 1</span>
                      <span className={currentStep >= 2 ? 'active' : ''}>Step 2</span>
                      <span className={currentStep >= 3 ? 'active' : ''}>Step 3</span>
                    </div>
                  </div>

                  <form id="stepForm" onSubmit={handleSubmit} enctype="multipart/form-data">
                    <input type="hidden" name="userId" value={formData.userId} />
                    {currentStep === 1 && (
                      <div className="step step-1">
                        <div className="step-form-heading">
                          <h2>Let's get started!</h2>
                          <p>Help us understand your business so we can prepare our best offer for you.</p>
                        </div>
                        <div className="row">

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>Business Name <span>*</span></label>
                              <input type="text" name="businessName" required value={formData.businessName}
                                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>DBA (Optional) <span>*</span></label>
                              <input type="text" name="dba" value={formData.dba}
                                onChange={(e) => setFormData({ ...formData, dba: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-12">
                            <div className="step-form-field">
                              <label>Business Address <span>*</span></label>
                              <input type="text" name="businessAddress" required value={formData.businessAddress}
                                onChange={(e) => setFormData({ ...formData, businessAddress: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-12">
                            <div className="step-form-field address-field">
                              <label>Address Line 2</label>
                              <input type="text" name="addressLine2" required value={formData.addressLine2}
                                onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field address-field">
                              <label>City</label>
                              <input type="text" name="city" required value={formData.city}
                                onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field address-field">
                              <label>State</label>
                              <input type="text" name="state" required value={formData.state}
                                onChange={(e) => setFormData({ ...formData, state: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-12">
                            <div className="step-form-field address-field">
                              <label>Zip Code</label>
                              <input type="text" name="zipCode" required value={formData.zipCode}
                                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>Business Name <span>*</span></label>

                              <input type="text" name="bName" required value={formData.bName}
                                onChange={(e) => setFormData({ ...formData, bName: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>Email Address <span>*</span></label>
                              <input type="text" name="email" required value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>Tax ID/EIN <span>*</span></label>
                              <input type="text" name="taxId" required value={formData.taxId}
                                onChange={(e) => setFormData({ ...formData, taxId: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>Date Business Started <span>*</span></label>
                              <input type="text" name="startDate" required value={formData.startDate}
                                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>Website</label>
                              <input type="text" name="website" required value={formData.website}
                                onChange={(e) => setFormData({ ...formData, website: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>How much money do you require?</label>
                              <input type="number" name required />
                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-12">
                            <div className="extra-field-on-seelect">
                              <label>Do you currently have an outstanding Short-Term Working Capital Loan? <span>*</span></label>
                              <select id="optionSelector" value={formData.loanStatus} onChange={(e) => setFormData({ ...formData, loanStatus: e.target.value })}>
                                <option value="">-select-</option>
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                              </select>
                            </div>
                            {formData.loanStatus === 'Yes' && (
                              <div className="step-form-field" style={{ marginTop: 10 }}>
                                <label htmlFor="extraInput">What is your current balance?</label>
                                <input
                                  type="text"
                                  id="extraInput"
                                  value={formData.currentBalance}
                                  onChange={(e) => setFormData({ ...formData, currentBalance: e.target.value })}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                        <button type="button" onClick={nextStep}>Next</button>
                      </div>
                    )}

                    {currentStep === 2 && (
                      <div className="step step-2">
                        <div className="step-form-heading">
                          <h2>Now, a bit about you...</h2>
                          <p>We need some basic information about the business ownership and control.</p>
                        </div>

                        <div className="row">
                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label for="entity">Entity</label>
                              <select id="entity" name="entity" value={formData.entity}
                                onChange={(e) => setFormData({ ...formData, entity: e.target.value })} >

                                <option value="s-corp">S Corporation</option>
                                <option value="c-corp">C Corporation (C Corp)</option>
                                <option value="llc">Limited Liability Company (LLC)</option>
                                <option value="lp">Limited Partnership (LP)</option>
                                <option value="llp">Limited Liability Partnership (LLP)</option>
                                <option value="sole-proprietor">Sole Proprietor</option>
                                <option value="pllc">Professional Liability Company (PLLC)</option>
                                <option value="pc">Professional Corporation (PC)</option>
                                <option value="gp">General Partnership (GP)</option>

                              </select>
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label for="industry">Industry Type</label>
                              <select id="industry" name="industry" value={formData.industry}
                                onChange={(e) => setFormData({ ...formData, industry: e.target.value })} >
                                <option value="automotive">Automotive</option>
                                <option value="food-hospitality">Food / Hospitality / Restaurant</option>
                                <option value="business-info">Business and Information Services</option>
                                <option value="construction">Construction</option>
                                <option value="utilities">Utilities</option>
                                <option value="contracting">Contracting</option>
                                <option value="personal-services">Personal Services</option>
                                <option value="healthcare">Healthcare</option>
                                <option value="health-services">Health Services</option>
                                <option value="education">Education</option>
                                <option value="real-estate">Real Estate and Housing</option>
                                <option value="entertainment">Entertainment</option>
                                <option value="security-legal">Safety, Security and Legal</option>
                                <option value="technology">Technology</option>
                                <option value="transportation">Transportation</option>
                                <option value="other">Other</option>
                              </select>
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>Owner First Name <span>*</span></label>
                              <input type="text" required name="ownerFirstName" value={formData.ownerFirstName}
                                onChange={(e) => setFormData({ ...formData, ownerFirstName: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>Owner Last Name <span>*</span></label>
                              <input type="text" name="ownerLastName" required value={formData.ownerLastName}
                                onChange={(e) => setFormData({ ...formData, ownerLastName: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-12">
                            <div className="step-form-field">
                              <label htmlFor="phone1">
                                Cell Phone <span style={{ color: 'red' }}>*</span>
                              </label>
                              <div className="phone-input">
                                <input
                                  type="number"
                                  id="phone1"
                                  maxLength={3}
                                  value={formData.cellPhone[0]}
                                  onChange={(e) => handlePhoneChange(e, 0)}
                                  onInput={(e) => moveToNext(e, 'phone2')}
                                  required /> -
                                <input
                                  type="number"
                                  id="phone2"
                                  maxLength={3}
                                  value={formData.cellPhone[1]}
                                  onChange={(e) => handlePhoneChange(e, 1)}
                                  onInput={(e) => moveToNext(e, 'phone3')}
                                  required /> -
                                <input
                                  type="number"
                                  id="phone3"
                                  maxLength={4}
                                  value={formData.cellPhone[2]}
                                  onChange={(e) => handlePhoneChange(e, 2)}
                                  required />
                              </div>
                            </div>
                          </div>


                          <div className="col-md-12 col-lg-12 col-12">
                            <div className="step-form-field">
                              <label>Home Address <span>*</span></label>
                              <input type="text" name="homeAddress" required value={formData.homeAddress}
                                onChange={(e) => setFormData({ ...formData, homeAddress: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-12">
                            <div className="step-form-field address-field">
                              <label>Street Address</label>

                              <input type="text" name="streetAddress" required value={formData.streetAddress}
                                onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })} />

                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field address-field">
                              <label>City</label>

                              <input type="text" name="owner_city" required value={formData.owner_city}
                                onChange={(e) => setFormData({ ...formData, owner_city: e.target.value })} />
                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field address-field">
                              <label>State</label>

                              <input type="text" name="owner_state" required value={formData.owner_state}
                                onChange={(e) => setFormData({ ...formData, owner_state: e.target.value })} />

                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-12">
                            <div className="step-form-field address-field">
                              <label>Zip Code</label>

                              <input type="text" name="owner_zipCode" required value={formData.owner_zipCode}
                                onChange={(e) => setFormData({ ...formData, owner_zipCode: e.target.value })} />

                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>Date of Birth<span>*</span></label>

                              <input type="text" name="dob" required value={formData.dob}
                                onChange={(e) => setFormData({ ...formData, dob: e.target.value })} />

                            </div>
                          </div>

                          <div className="col-md-6 col-lg-6 col-12">
                            <div className="step-form-field">
                              <label>SSN<span>*</span></label>

                              <input type="text" name="ssn" required value={formData.ssn}
                                onChange={(e) => setFormData({ ...formData, ssn: e.target.value })} />

                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-12">
                            <div className="step-form-field">
                              <label>
                                Percentage of Ownership <span>*</span>
                              </label>
                              <input
                                type="number"
                                name="ownership"
                                required
                                value={ownership}
                                onChange={(e) => setOwnership(e.target.value)}
                              />
                            </div>

                            {showOwner2Fields() && (
                              <div className="row">
                                <div className="col-lg-4">
                                  <div className="step-form-field">
                                    <label>Owner 2 Phone Number</label>

                                    <input type="number" name="owner2Phone" required value={formData.owner2Phone}
                                      onChange={(e) => setFormData({ ...formData, owner2Phone: e.target.value })} />

                                  </div>
                                </div>
                                <div className="col-lg-4">
                                  <div className="step-form-field">
                                    <label>Owner 2 Email Address</label>

                                    <input type="email" name="owner2Email" required value={formData.owner2Email}
                                      onChange={(e) => setFormData({ ...formData, owner2Email: e.target.value })} />

                                  </div>
                                </div>
                                <div className="col-lg-4">
                                  <div className="step-form-field">
                                    <label>Owner 2 Percentage of Ownership</label>

                                    <input type="text" name="owner2Ownership" required value={formData.owner2Ownership}
                                      onChange={(e) => setFormData({ ...formData, owner2Ownership: e.target.value })} />



                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="col-md-12 col-lg-12 col-12">
                            <div className="step-form-field">
                              <label>Terms and Conditions<span>*</span></label>
                              <div className="step-form-terms-text">
                                <p>
                                  By “signing” (checking "I accept the Terms and Conditions") the business owners/principals: 1.) certify that all information and documentation in connection with this Application is true, correct and
                                  complete; and 2.) authorize BankBunny, and/or its affiliates, partners and lenders to receive credit reports and any other information regarding the Business and its owners and principals
                                  from third parties, to verify any information provided on the Application.
                                </p>
                              </div>
                              <div className="accept-term-check">
                                <input
                                  type="checkbox"
                                  name="termsAccepted"
                                  checked={formData.termsAccepted}
                                  onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
                                  required
                                />
                                <label>I accept the Terms and Conditions.</label>
                              </div>
                            </div>
                          </div>


                        </div>
                        <div className="step-btns">
                          <button type="button" onClick={prevStep}>Previous</button>
                          <button type="button" onClick={nextStep}>Next</button>
                        </div>
                      </div>
                    )}

                    {/* Step 3 */}
                    {currentStep === 3 && (
                      <div className="step step-3">
                        <div className="step-form-heading">
                          <h2>Last Step!</h2>
                          <p>We need your bank statements to review your financials and get you a decision.</p>
                        </div>

                        <div className="step-upload-field-main">
                          <p>Please upload the most recent 3 months of business bank statements</p>
                          <div className="container">
                            <input
                              type="file"
                              name="bankStatements[]"
                              id="file-input-1"
                              multiple
                              onChange={(e) => handleFileChange(e, setFiles)}
                            />
                            <label htmlFor="file-input-1" style={{ cursor: 'pointer' }}>
                              &nbsp; Choose File(s)
                              <i className="fa-solid fa-arrow-up-from-bracket" style={{ marginLeft: '5px' }}></i>
                            </label>
                            <div id="num-of-files">
                              {files.length > 0 ? `${files.length} file(s) selected` : 'No files selected'}
                            </div>
                            <ul id="files-list">
                              {files.map((file, index) => (
                                <li key={index}>{file.name}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="extra-field-on-select upload-file-field">
                          <label>Do you have a third business bank account?</label>
                          <select
                            className="upload-trigger"
                            value={hasThirdAccount}
                            onChange={handleThirdAccountChange} >
                            <option value="">-select-</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                          </select>

                          {hasThirdAccount === 'Yes' && (
                            <div className="step-upload-field-main">
                              <p>Please upload the most recent 3 months of business bank statements for the third account</p>
                              <div className="container">
                                <input
                                  type="file"
                                  id="file-input-2"
                                  name="thirdAccountStatements[]"
                                  multiple
                                  onChange={(e) => handleFileChange(e, setFilesSecond)}
                                />
                                <label htmlFor="file-input-2" style={{ cursor: 'pointer' }}>
                                  &nbsp; Choose File(s)
                                  <i className="fa-solid fa-arrow-up-from-bracket" style={{ marginLeft: '5px' }}></i>
                                </label>
                                <div id="num-of-files-2">
                                  {filesSecond.length > 0
                                    ? `${filesSecond.length} file(s) selected`
                                    : 'No files selected'}
                                </div>
                                <ul id="files-list-2" className="file-list">
                                  {filesSecond.map((file, index) => (
                                    <li key={index}>{file.name}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="col-md-12 col-lg-12 col-12">
                          <div className="signature-section">
                            <label>
                              Signature<span style={{ color: 'red' }}>*</span>
                            </label>
                            <SignatureCanvas
                              penColor="black"
                              canvasProps={{ className: 'sigCanvas' }}
                              ref={sigRef}
                              backgroundColor="#fff"
                            />
                            <div style={{ marginTop: '10px' }}>
                              <button type="button" onClick={clear}>Clear</button>
                              <button type="button" onClick={save} style={{ marginLeft: '10px' }}>Save</button>
                            </div>
                          </div>
                        </div>

                        <div className="btm-steptext">
                          <p>
                            Alternatively, you can email your statements directly to{" "}
                            <Link to="mailto:apps@americanstimulusfunding.com">
                              apps@americanstimulusfunding.com
                            </Link>, or you can fax them to{" "}
                            <Link to="tel:888-577-4631">888-577-4631</Link>.
                          </p>
                        </div>

                        <div className="step-btns">
                          <button type="button" onClick={prevStep}>Previous</button>
                          <button type="submit">Submit</button>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Form;

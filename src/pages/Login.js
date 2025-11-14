import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    retypePassword: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmittingLogin, setIsSubmittingLogin] = useState(false);

  const handleChange = (e, setter) => {
    const { name, value } = e.target;
    setter(prev => ({ ...prev, [name]: value }));
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLoginSubmit = async () => {
    const username = loginData.username.trim();
    const password = loginData.password;

    if (!username || !password) {
      toast.error('Please fill in all login fields.');
      return;
    }
    setIsSubmittingLogin(true);
    try {
      // Step 1: Fetch CSRF token from Laravel backend
      const csrfRes = await fetch('https://bankbunny.demo-customproject.com/backend/csrf-token', {
        credentials: 'include', // send cookies
      });

      if (!csrfRes.ok) {
        throw new Error('Failed to fetch CSRF token');
      }

      const csrfData = await csrfRes.json();
      const csrfToken = csrfData.csrfToken;

      // Step 2: Make login request with CSRF token in header
      const res = await fetch('https://bankbunny.demo-customproject.com/backend/user/login-submit', {
        method: 'POST',
        credentials: 'include', // send session cookies
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrfToken,  // important for Laravel CSRF validation
        },
        body: JSON.stringify({ username, password }),
      });

      const result = await res.json();

      if (result.status) {
        toast.success('Login Successful!');
        console.log('Login result:', result.data);
        localStorage.setItem('user', JSON.stringify(result.data));
        window.location.href = 'https://bankbunny.demo-customproject.com/backend/user/dashboard';
      } else {
        toast.error(result.message || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      toast.error('An error occurred while logging in.');
    } finally {
      setIsSubmittingLogin(false);
    }
  };

  const handleRegisterSubmit = async () => {
    const { firstName, lastName, email, password, retypePassword } = registerData;

    // Trim all string values
    const trimmed = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      password,
      retypePassword
    };

    // Validation
    if (!trimmed.firstName || !trimmed.lastName || !trimmed.email || !password || !retypePassword) {
      toast.error('Please fill in all fields.');
      return;
    }

    if (!validateEmail(trimmed.email)) {
      toast.error('Invalid email format.');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }

    if (password !== retypePassword) {
      toast.error('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      // Step 1: Fetch CSRF token from Laravel backend
      const csrfRes = await fetch('https://bankbunny.demo-customproject.com/backend/csrf-token', {
        credentials: 'include', // send cookies
      });

      if (!csrfRes.ok) {
        throw new Error('Failed to fetch CSRF token');
      }

      const csrfData = await csrfRes.json();
      const csrfToken = csrfData.csrfToken;


      const res = await fetch('https://bankbunny.demo-customproject.com/backend/user/register-submit', {
        method: 'POST',
        credentials: 'include', // send session cookies
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrfToken,  // important for Laravel CSRF validation
        },
        body: JSON.stringify(trimmed),
      });

      const result = await res.json();
      if (result.status) {
        toast.success('Registration successful!');
        localStorage.setItem('user', JSON.stringify(result.data));
        window.location.href = 'https://bankbunny.demo-customproject.com/backend/user/dashboard';
      } else {
        toast.error(result.message || 'Registration failed.');
      }
    } catch (err) {
      console.error('Registration error:', err);
      toast.error('An error occurred during registration.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="login_content_area">
      <div className="container">
        <div className="row">

          {/* Login Form */}
          <div className="col-md-6 col-sm-6 col-xs-12">
            <div className="login_area">
              <h2>Log in</h2>
              <div className="form_area">
                <div className="fields_area">
                  <input
                    name="username"
                    type="text"
                    placeholder="Email Address"
                    className="form-control"
                    value={loginData.username}
                    onChange={(e) => handleChange(e, setLoginData)}
                  />
                </div>
                <div className="fields_area">
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    className="form-control"
                    value={loginData.password}
                    onChange={(e) => handleChange(e, setLoginData)}
                  />
                </div>
                <div className="fields_area buttons_area">
                  <input
                    type="button"
                    value={isSubmittingLogin ? 'Logging in...' : 'LOG IN'}
                    onClick={handleLoginSubmit}
                    disabled={isSubmittingLogin}
                  />
                </div>
                <div className="fields_area custom-control custom-radio">
                  <span>
                    <input type="checkbox" />
                    <p>Remind Me</p>
                  </span>
                  <Link to="/forgot-password">Forget Password?</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Register Form */}
          <div className="col-md-6 col-sm-6 col-xs-12">
            <div className="register_area">
              <h2>Create Your Account</h2>
              <div className="form_area">
                <div className="row">
                  <div className="col-xs-12 col-sm-6">
                    <div className="fields_area">
                      <input
                        name="firstName"
                        type="text"
                        placeholder="First Name"
                        className="form-control"
                        value={registerData.firstName}
                        onChange={(e) => handleChange(e, setRegisterData)}
                      />
                    </div>
                  </div>
                  <div className="col-xs-12 col-sm-6">
                    <div className="fields_area">
                      <input
                        name="lastName"
                        type="text"
                        placeholder="Last Name"
                        className="form-control"
                        value={registerData.lastName}
                        onChange={(e) => handleChange(e, setRegisterData)}
                      />
                    </div>
                  </div>
                </div>
                <div className="fields_area">
                  <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    className="form-control"
                    value={registerData.email}
                    onChange={(e) => handleChange(e, setRegisterData)}
                  />
                </div>
                <div className="fields_area">
                  <input
                    name="password"
                    type="password"
                    placeholder="Enter Password"
                    className="form-control"
                    value={registerData.password}
                    onChange={(e) => handleChange(e, setRegisterData)}
                  />
                </div>
                <div className="fields_area">
                  <input
                    name="retypePassword"
                    type="password"
                    placeholder="Retype Password"
                    className="form-control"
                    value={registerData.retypePassword}
                    onChange={(e) => handleChange(e, setRegisterData)}
                  />
                </div>
                <div className="fields_area custom-control custom-radio">
                  <p>
                    By creating an account, you agree to our
                    <Link to="" className="terms-h">Terms & Conditions</Link>
                  </p>
                </div>
                <div className="fields_area buttons_area">
                  <input
                    type="button"
                    value={isSubmitting ? 'Creating Account...' : 'CREATE ACCOUNT'}
                    onClick={handleRegisterSubmit}
                    disabled={isSubmitting}
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </section>
  );
};

export default Login;

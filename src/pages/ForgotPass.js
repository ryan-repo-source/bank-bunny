import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleForgotPassword = async () => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      toast.error('Please enter your email.');
      return;
    }

    if (!validateEmail(trimmedEmail)) {
      toast.error('Invalid email format.');
      return;
    }

    setIsSubmitting(true);
    try {
      const csrfRes = await fetch('https://bankbunny.demo-customproject.com/backend/csrf-token', {
        credentials: 'include',
      });

      if (!csrfRes.ok) throw new Error('Failed to fetch CSRF token');

      const csrfData = await csrfRes.json();
      const csrfToken = csrfData.csrfToken;

      const res = await fetch('https://bankbunny.demo-customproject.com/backend/user/forgot-submit', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrfToken,
        },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const result = await res.json();

      if (result.status) {
        toast.success('Password reset link sent to your email.');
      } else {
        toast.error(result.message || 'Failed to send reset link.');
      }
    } catch (err) {
      console.error('Forgot Password Error:', err);
      toast.error('An error occurred while processing your request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="login_content_area">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-sm-8 col-xs-12">
            <div className="login_area">
              <h2>Forgot Password</h2>
              <p>Please enter your email address. You will receive a link to reset your password.</p>
              <div className="login_area">
                <div className="fields_area">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="fields_area buttons_area">
                  <input
                    type="button"
                    value={isSubmitting ? 'Submitting...' : 'SEND RESET LINK'}
                    onClick={handleForgotPassword}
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

export default ForgotPassword;

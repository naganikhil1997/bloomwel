import React, { useState } from 'react';
import { NavLink, useHistory } from 'react-router-dom';
import { Button, Form } from 'react-bootstrap';
import LayoutFullpage from 'layout/LayoutFullpage';
import CsLineIcons from 'cs-line-icons/CsLineIcons';
import HtmlHead from 'components/html-head/HtmlHead';

const Login = () => {
  const title = 'Patient Login';
  const description = 'Login Page for Patients';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const history = useHistory();

  const accessToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJhcGlfYWRtaW4iLCJDdXN0b21PYmplY3RDYW5CZUFkZGVkSGVyZSJdLCJuYmYiOjE3NTg2MjMxMjIsImV4cCI6MTc1OTIyNzkyMiwiaWF0IjoxNzU4NjIzMTIyfQ.yAMzC-D-w9EnDqAfUuv41q20Xc6FOKw6-PmKTgB3DDw';

  const validateForm = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    try {
      const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/PatientOperations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          Json: JSON.stringify({
            Email: email,
            Password: password,
          }),
          Condition: 'Patient_login',
          Type: '',
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Login successful:', data);

        const document = JSON.parse(data.document);
        console.log('Table data:', document.Table);

        localStorage.setItem('accessToken', accessToken);
        console.log('Access token stored in local storage:', localStorage.getItem('accessToken'));

        if (document.Table && document.Table.length > 0) {
          localStorage.setItem('user', JSON.stringify(document.Table[0]));
          console.log('User details stored in local storage:', localStorage.getItem('user'));
        }

        history.push('/dashboards/elearning');
      } else {
        const errorData = await response.json();
        console.error(`Login failed with status ${response.status}: ${response.statusText}`);
        console.error('Error details:', errorData);
        alert(`Login failed: ${response.statusText}`);
      }
    } catch (error) {
      console.error('An error occurred during login:', error);
      alert('An unexpected error occurred. Please try again later.');
    }
  };

  const navigating = () => {
    history.push('/register');
  };

  const leftSide = (
    <div className="min-h-100 d-flex align-items-center">
      <div className="w-100 w-lg-75 w-xxl-50">
        <div>
          <div className="mb-5">
            <h1 className="display-3 text-white">Discover the Power of</h1>
            <h1 className="display-3 text-white">Personalized Therapy with Bloom Well</h1>
          </div>
          <p className="h6 text-white lh-1-5 mb-5">
            Bloom Well is more than just a therapy platform; it's a revolution in mental wellness. Our cutting-edge AI technology and personalised approach
            ensure that you receive the most effective and empathetic care possible....
          </p>
          <div className="mb-5">
            <Button size="lg" variant="outline-white" href="/">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const rightSide = (
    <div className="sw-lg-70 min-h-100 bg-foreground d-flex justify-content-center align-items-center shadow-deep py-5 full-page-content-right-border">
      <div className="sw-lg-50 px-5">
        <div className="sh-11">
          <NavLink to="/">
            <div className="d-flex align-items-center flex-column mb-5">
              <img src="https://bloomwell.ai/assets/images/logo-3.png" className="theme-filter" alt="bloomwell" />
            </div>
          </NavLink>
        </div>
        <div className="mb-5">
          <h2 className="cta-1 mb-0 text-primary">Welcome,</h2>
          <h2 className="cta-1 text-primary">let's get started!</h2>
        </div>
        <div className="mb-5">
          <p className="h6">Please use your credentials to login.</p>
          <p className="h6">
            If you are not a member, please <NavLink to="/register">register</NavLink>.
          </p>
        </div>
        <div>
          <form id="loginForm" className="tooltip-end-bottom" onSubmit={handleSubmit}>
            <div className="mb-3 filled form-group tooltip-end-top">
              <CsLineIcons icon="email" />
              <Form.Control type="text" name="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              {errors.email && <div className="d-block invalid-tooltip">{errors.email}</div>}
            </div>
            <div className="mb-3 filled form-group tooltip-end-top">
              <CsLineIcons icon="lock-off" />
              <Form.Control type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
              <NavLink className="text-small position-absolute t-3 e-3" to="/forgot-password">
                Forgot?
              </NavLink>
              {errors.password && <div className="d-block invalid-tooltip">{errors.password}</div>}
            </div>
            <div className="d-flex justify-content-between w-100">
              <Button size="lg" type="submit">
                Login
              </Button>
              <Button size="lg" type="submit" onClick={navigating}>
                User Register
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <HtmlHead title={title} description={description} />
      <LayoutFullpage left={leftSide} right={rightSide} />
    </>
  );
};

export default Login;

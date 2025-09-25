import React, { useState } from 'react';
import { NavLink,useHistory } from 'react-router-dom';
import { Button, Form } from 'react-bootstrap';
import LayoutFullpage from 'layout/LayoutFullpage';
import CsLineIcons from 'cs-line-icons/CsLineIcons';
import HtmlHead from 'components/html-head/HtmlHead';

const Register = () => {
  const title = 'Register';
  const description = 'Register Page';

  const history = useHistory();

  
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    password: '',
    mobile: '',
    terms: false,
  });

  
  const [formErrors, setFormErrors] = useState({});

  const accessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJhcGlfYWRtaW4iLCJDdXN0b21PYmplY3RDYW5CZUFkZGVkSGVyZSJdLCJuYmYiOjE3NTg2MjMxMjIsImV4cCI6MTc1OTIyNzkyMiwiaWF0IjoxNzU4NjIzMTIyfQ.yAMzC-D-w9EnDqAfUuv41q20Xc6FOKw6-PmKTgB3DDw';

 
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormValues({
      ...formValues,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  
  const validateForm = () => {
    const errors = {};
    if (!formValues.name) errors.name = 'Name is required';
    if (!formValues.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formValues.email)) {
      errors.email = 'Email is invalid';
    }
    if (!formValues.password) {
      errors.password = 'Password is required';
    } else if (formValues.password.length < 6) {
      errors.password = 'Must be at least 6 chars!';
    }
    if (!formValues.mobile) errors.mobile = 'Mobile number is required';
    if (!formValues.terms) errors.terms = 'Terms must be accepted';

    return errors;
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length === 0) {
      try {
        const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/PatientOperations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`, 
          },
          body: JSON.stringify({
            Json: JSON.stringify({
              Name: formValues.name,
              Mobile: formValues.mobile,
              Email: formValues.email,
              Password: formValues.password,
            }),
            Condition: 'Patient_Signup',
            Type: '',
          }),
        });
  
        if (response.ok) {
          const data = await response.json();
          console.log('Registration successful:', data);
          
        } else {
          const errorData = await response.json().catch(() => null);
          console.error(`Registration failed with status ${response.status}: ${response.statusText}`);
          if (errorData) {
            console.error('Error details:', errorData);
          } else {
            console.error('No JSON response body was returned.');
          }
          alert(`Registration failed: ${response.statusText}`);
        }
      } catch (error) {
        console.error('An error occurred during registration:', error);
        alert('An unexpected error occurred. Please try again later.');
      }
    } else {
      setFormErrors(errors);
    }
  };
  const navigate = () =>{
    history.push('/Login');
  }
  
  const leftSide = (
    <div className="min-h-100 d-flex align-items-center">
      <div className="w-100 w-lg-75 w-xxl-50">
        <div>
          <div className="mb-5">
            <h1 className="display-3 text-white">Discover the Power of</h1>
            <h1 className="display-3 text-white">Personalized Therapy with Bloom Well</h1>
          </div>
          <p className="h6 text-white lh-1-5 mb-5">
          Bloom Well is more than just a therapy platform; it's a revolution in mental wellness. Our cutting-edge AI technology and personalised approach ensure that you receive the most effective and empathetic care possible...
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
            <div className="logo-default" />
          </NavLink>
        </div>
        <div className="mb-5">
          <h2 className="cta-1 mb-0 text-primary">Welcome,</h2>
          <h2 className="cta-1 text-primary">let's get the ball rolling!</h2>
        </div>
        <div className="mb-5">
          <p className="h6">Please use the form to register.</p>
          <p className="h6">
            If you are a member, please <NavLink to="/login">login</NavLink>.
          </p>
        </div>
        <div>
          <form id="registerForm" className="tooltip-end-bottom" onSubmit={handleSubmit}>
            <div className="mb-3 filled form-group tooltip-end-top">
              <CsLineIcons icon="user" />
              <Form.Control
                type="text"
                name="name"
                placeholder="Name"
                value={formValues.name}
                onChange={handleChange}
              />
              {formErrors.name && <div className="d-block invalid-tooltip">{formErrors.name}</div>}
            </div>
            <div className="mb-3 filled form-group tooltip-end-top">
              <CsLineIcons icon="mobile" />
              <Form.Control
                type="text"
                name="mobile"
                placeholder="Mobile"
                value={formValues.mobile}
                onChange={handleChange}
              />
              {formErrors.mobile && <div className="d-block invalid-tooltip">{formErrors.mobile}</div>}
            </div>
            <div className="mb-3 filled form-group tooltip-end-top">
              <CsLineIcons icon="email" />
              <Form.Control
                type="text"
                name="email"
                placeholder="Email"
                value={formValues.email}
                onChange={handleChange}
              />
              {formErrors.email && <div className="d-block invalid-tooltip">{formErrors.email}</div>}
            </div>
            <div className="mb-3 filled form-group tooltip-end-top">
              <CsLineIcons icon="lock-off" />
              <Form.Control
                type="password"
                name="password"
                placeholder="Password"
                value={formValues.password}
                onChange={handleChange}
              />
              {formErrors.password && <div className="d-block invalid-tooltip">{formErrors.password}</div>}
            </div>
            <div className="mb-3 position-relative form-group">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  name="terms"
                  onChange={handleChange}
                  checked={formValues.terms}
                />
                <label className="form-check-label">
                  I have read and accept the{' '}
                  <NavLink to="/" target="_blank">
                    terms and conditions.
                  </NavLink>
                </label>
                {formErrors.terms && <div className="d-block invalid-tooltip">{formErrors.terms}</div>}
              </div>
            </div>
            <div className="d-flex justify-content-between w-100">
            <Button size="lg" type="submit">
              Signup
            </Button>
            
            <Button size="lg" type="submit" onClick={navigate}>
              Login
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

export default Register;
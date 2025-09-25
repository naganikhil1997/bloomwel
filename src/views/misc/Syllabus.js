import React from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import HtmlHead from 'components/html-head/HtmlHead';
import BreadcrumbList from 'components/breadcrumb-list/BreadcrumbList';
import CsLineIcons from 'cs-line-icons/CsLineIcons';

const Material = () => {
  const title = 'About Bloomwell';
  const description = 'Elearning Portal Syllabus Page';

  const breadcrumbs = [{ to: '', text: '' }];
  return (
    <>
      <HtmlHead title={title} description={description} />
      {/* Title and Top Buttons Start */}
      <div className="page-title-container">
        <Row>
          {/* Title Start */}
          <Col md="7">
            <h1 className="mb-0 pb-0 display-4">{title}</h1>
            <BreadcrumbList items={breadcrumbs} />
          </Col>
          {/* Title End */}
        </Row>
      </div>
      {/* Title and Top Buttons End */}

      <Row className="g-5">
        <Col xl="4" xxl="3">
          {/* About Start */}
          <Card className="mb-5">
            <Card.Body className="mb-n5">
              <div className="d-flex align-items-center flex-column mb-5">
              <img src="https://bloomwell.ai/assets/images/logo-3.png"  className='theme-filter' alt = 'bloomwell'/>
              </div>
              <div className="mb-5">
                <p>
                Mental wellness is a gentle journey, and we're here to walk alongside you with compassion and understanding.
                </p>
              </div>
              <div className="mb-5">
                <p className="text-small text-muted mb-2">CONTACT</p>
                <NavLink to="#" className="d-block body-link mb-1">
                  <CsLineIcons icon="screen" className="me-2" size="17" />
                  <span className="align-middle">bloomwell.com</span>
                </NavLink>
                <NavLink to="#" className="d-block body-link mb-1">
                  <CsLineIcons icon="email" className="me-2" size="17" />
                  <span className="align-middle">contact@bloomwell.com</span>
                </NavLink>
              </div>
            </Card.Body>
          </Card>
          {/* About End */}

          {/* Grading Start */}
          <h2 className="small-title">Grading</h2>
          <Card>
            <Card.Body className="mb-n3">
              <Row className="gx-2 mb-3">
                <Col>A</Col>
                <Col xs="auto">90% - 100%</Col>
              </Row>
              <Row className="gx-2 mb-3">
                <Col>B</Col>
                <Col xs="auto">80% - 89</Col>
              </Row>
              <Row className="gx-2 mb-3">
                <Col>C</Col>
                <Col xs="auto">70% - 79%</Col>
              </Row>
              <Row className="gx-2 mb-3">
                <Col>D</Col>
                <Col xs="auto">60% - 69%</Col>
              </Row>
              <Row className="gx-2 mb-3">
                <Col>E</Col>
                <Col xs="auto">59% or less</Col>
              </Row>
            </Card.Body>
          </Card>
          {/* Grading End */}
          
        </Col>

        <Col xl="8" xxl="9">
          {/* Course Start */}
          {/* <h1 className="small-title">Courses</h1> */}
          <Card className="mb-5">
            
            <Card.Body>
            
              <div className="mb-4">
                <h1 style={{ color: 'rgb(167, 114, 203)'}} >Where AI Meets Empathy for Your Mental Wellness</h1>
                &nbsp;&nbsp;&nbsp; 
                <div className="heading">Why Choose Bloom Well ?</div>
                <p>Mental wellness is a gentle journey, and we're here to walk alongside you with compassion and understanding. Bloom Well is your safe haven—a place where you can explore your inner world, discover peace, and cultivate a sense of well-being that radiates through your life.</p>
              </div>
              <div className="mb-4">
                <div className="heading">How We Support You ?</div>
                <p>
                Step into the world of Bloom Well—ai place where innovation and compassion converge to redefine mental health support. Our mission? To make personalised, effective care accessible to all through advanced artificial intelligence.


                </p>
              </div>
              
              <div>
                <div className="heading">Objectives</div>
                <ol className="ps-4 mb-0">
                  
                  <li>
                  Empathy
                    <p>
                    We understand and address your emotional needs.
                    </p>
                  </li>
                  <li>
                  Innovation
                    <p>Our AI tech evolves to provide top-notch support.</p>
                  </li>
                  <li>
                  Accessibility
                    <p>Quality mental health care for everyone.</p>
                  </li>
                  <li>
                  Integrity
                    <p>We uphold privacy and ethical standards.</p>
                  </li>
                  <li>
                  Empathy
                    <p>We understand and address your emotional needs.</p>
                  </li>
                  <li>
                  Innovation
                    <p>Our AI tech evolves to provide top-notch support.</p>
                  </li>
                  <li>
                  Accessibility
                    <p className="mb-0">Quality mental health care for everyone.</p>
                  </li>
                  &nbsp;&nbsp;&nbsp; 
                  
                  <li>
                 
                  Integrity
                    <p className="mb-0">We uphold privacy and ethical standards.</p>
                  </li>
                </ol>
              </div>
            </Card.Body>
          </Card>
          {/* Course End */}

        </Col>
      </Row>
    </>
  );
};

export default Material;

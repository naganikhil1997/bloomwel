import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import Rating from 'react-rating';
import HtmlHead from 'components/html-head/HtmlHead';
import BreadcrumbList from 'components/breadcrumb-list/BreadcrumbList';
import CsLineIcons from 'cs-line-icons/CsLineIcons';
import ScrollByCount from 'components/scroll-by-count/ScrollByCount';
import { OverlayScrollbarsComponent } from 'overlayscrollbars-react';
import { DEFAULT_USER } from 'config';
import defaultDoctorImage from '../../assets/images/doctor_img.jpg';

const SchoolDashboard = () => {
  const title = 'Concerns & more';
  const description = 'Elearning Portal School Dashboard Page';

  const breadcrumbs = [{ to: '', text: 'Home' }];
  const accessToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJhcGlfYWRtaW4iLCJDdXN0b21PYmplY3RDYW5CZUFkZGVkSGVyZSJdLCJuYmYiOjE3NTg2MjMxMjIsImV4cCI6MTc1OTIyNzkyMiwiaWF0IjoxNzU4NjIzMTIyfQ.yAMzC-D-w9EnDqAfUuv41q20Xc6FOKw6-PmKTgB3DDw';

  const [appointmentHistory, setAppointmentHistory] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [healthConcern, setHealthConcern] = useState([]);
  const [showAllAppointments, setShowAllAppointments] = useState(false);

  useEffect(() => {
    const fetchAppointmentHistory = async () => {
      try {
        const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/PatientOperations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            Json: JSON.stringify({
              PatientId: DEFAULT_USER.patientId,
              AppointmentID: '',
              DoctorId: '',
            }),
            Condition: 'Get_AppointmentHistory',
            Type: '',
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Network response was not ok: ${errorText}`);
        }

        const data = await response.json();
        const document = JSON.parse(data.document);
        if (document.Table && document.Table.length > 0) {
          setAppointmentHistory(document.Table);
        }
      } catch (error) {
        console.error('Error fetching appointment history:', error);
      }
    };

    fetchAppointmentHistory();
  }, []);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/DoctorOperations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            Json: JSON.stringify({
              DoctorId: '',
            }),
            Condition: 'Get_Doctors',
            Type: '',
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Network response was not ok: ${errorText}`);
        }

        const data = await response.json();
        const document = JSON.parse(data.document);
        if (document.Table && document.Table.length > 0) {
          setDoctors(document.Table);
        }
      } catch (error) {
        console.error('Error fetching doctors:', error);
      }
    };

    fetchDoctors();
  }, []);

  useEffect(() => {
    const fetchHealthConcern = async () => {
      try {
        const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/GetDetails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            Json: JSON.stringify({
              ConcernId: '',
            }),
            Condition: 'Get_Concerns',
            Type: '',
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Network response was not ok: ${errorText}`);
        }

        const data = await response.json();
        console.log(data);
        const document = JSON.parse(data.document);
        if (document.Table && document.Table.length > 0) {
          setHealthConcern(document.Table);
        }
      } catch (error) {
        console.error('Error fetching appointment history:', error);
      }
    };

    fetchHealthConcern();
  }, []);

  const limitedDoctors = doctors.slice(0, 6);
  const limitedAppointments = showAllAppointments ? appointmentHistory : appointmentHistory.slice(0, 6);

  return (
    <>
      <HtmlHead title={title} description={description} />
      <div className="page-title-container">
        <Row>
          <Col md="7">
            <h1 className="mb-0 pb-0 display-4">{title}</h1>
          </Col>
        </Row>
      </div>

      <Row>
        <Col lg="6" className="mb-5">
          <div className="d-flex justify-content-between">
            <h2 className="small-title">Appointment History</h2>
            <button
              type="button"
              onClick={() => setShowAllAppointments(!showAllAppointments)}
              className="btn btn-icon btn-icon-end btn-xs btn-background-alternate p-0 text-small"
            >
              <span className="align-bottom">{showAllAppointments ? 'Show Less' : 'View All'}</span>
              <CsLineIcons icon="chevron-right" className="align-middle" size="12" />
            </button>
          </div>
          <div className="scroll-out">
            <ScrollByCount count="5">
              {Array.isArray(appointmentHistory) && appointmentHistory.length > 0 ? (
                limitedAppointments.map((appointment, index) => (
                  <Card key={appointment.AppointmentID || index} className="mb-2 sh-11 sh-md-8">
                    <Card.Body className="pt-0 pb-0 h-100">
                      <Row className="g-0 h-100 align-content-center">
                        <Col md="3" className="d-flex align-items-center mb-2 mb-md-0">
                          <NavLink to="/quiz/result" className="body-link text-truncate stretched-link">
                            {appointment.doctor_name}
                          </NavLink>
                        </Col>
                        <Col xs="5" md="4" className="d-flex align-items-center text-medium justify-content-start justify-content-md-center text-muted">
                          {appointment.Status}
                        </Col>
                        <Col xs="5" md="3" className="d-flex align-items-center justify-content-center text-muted">
                          {new Date(appointment.AppointmentDate).toLocaleDateString()}
                        </Col>
                        <Col xs="2" md="2" className="d-flex align-items-center text-muted text-medium mb-1 mb-md-0 justify-content-end">
                          <Badge bg="outline-primary" className="py-1 px-3 text-small lh-1-5">
                            {appointment.AppointmentTime}
                          </Badge>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                ))
              ) : (
                <div>Loading...</div>
              )}
            </ScrollByCount>
          </div>
        </Col>

        <Col lg="6" className="mb-5">
          <h2 className="small-title">Treatment Details</h2>
          <Card className="sh-40 h-lg-100-card">
            <Card.Body className="d-flex align-items-center justify-content-center h-100">
              <div className="text-center">
                <img src="/img/illustration/icon-performance.webp" className="theme-filter mb-3" alt="launch" />
                <p className="mb-3">You can find your test results below</p>
                <NavLink to="/quiz/list">
                  <Button variant="primary" className="btn-icon btn-icon-start mt-3 stretched-link">
                    <CsLineIcons icon="chevron-right" className="text-primary" />
                    Check Results
                  </Button>
                </NavLink>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col xl="6" xxl="4" className="mb-5">
          <h2 className="small-title">Concern And Problem</h2>
          <Card className="sh-40 h-xl-100-card">
            <Card.Body className="mb-n2 scroll-out h-100">
              <OverlayScrollbarsComponent options={{ scrollbars: { autoHide: 'leave' }, overflowBehavior: { x: 'hidden', y: 'scroll' } }} className="h-100">
                <Row className="g-0 mb-2">
                  <Col>
                    <div style={{ marginTop: '10px' }} className="d-flex flex-column pt-0 pb-0 ps-3 pe-4 h-100 justify-content-center">
                      <div className="d-flex flex-column">
                        <div className="text-alternate mt-n1 lh-1-25">
                          {healthConcern.map((concern) => (
                            <Row className="g-10" key={concern.ConcernId}>
                              <Col xs="auto">
                                <div className="sw-3 d-inline-block d-flex justify-content-start align-items-center h-100">
                                  <div className="sh-3">
                                    <CsLineIcons icon="triangle" className="text-tertiary align-top" />
                                  </div>
                                </div>
                              </Col>
                              <Col>{concern.ConcernName}</Col>
                              <Col xs="12" className="col-sm d-flex justify-content-center justify-content-sm-end">
                                <Button variant="outline-success" className="py-1 px-3 lh-1-5 ms-1 text-small">
                                  View
                                </Button>
                              </Col>
                            </Row>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Col>
                </Row>
              </OverlayScrollbarsComponent>
            </Card.Body>
          </Card>
        </Col>

        <Col xl="6" xxl="4" className="mb-5">
          <div className="d-flex justify-content-between">
            <h2 className="small-title">
              <NavLink to="/misc/syllabus" className="text-decoration-none">
                About Us
              </NavLink>
            </h2>
          </div>
          <NavLink to="/misc/syllabus" className="w-100 text-decoration-none">
            <Card className="w-100 sh-50 sh-md-40 h-xxl-100-card position-relative" style={{ cursor: 'pointer' }}>
              <img
                src="https://bloomwell.ai/assets/images/resource/about-1.jpg"
                className="card-img h-100 position-absolute"
                alt="card image"
                style={{ objectFit: 'cover', top: '0', left: '0', width: '100%' }}
              />
              <div className="card-img-overlay d-flex flex-column justify-content-end bg-transparent">
                <div>
                  <div className="cta-4 mb-2 text-white">Our AI tech evolves to provide top-notch support.</div>
                  <div className="text-white mb-0">Quality mental health care for everyone.</div>
                </div>
              </div>
            </Card>
          </NavLink>
        </Col>

        <Col xxl="4" className="mb-5">
          <h2 className="small-title">Payment Details</h2>
          <Card className="mb-2 sh-17 sh-sm-8">
            <Card.Body className="py-0">
              <Row className="h-100 align-content-center">
                <Col xs="12" sm="auto" className="mb-2 mb-sm-0 text-center text-sm-start">
                  <CsLineIcons icon="science" className="text-primary" />
                </Col>
                <Col xs="12" className="col-sm mb-3 mb-sm-0 text-center text-sm-start">
                  <div className="text-alternate">Dr Pavani</div>
                </Col>
                <Col xs="12" className="col-sm d-flex justify-content-center justify-content-sm-end">
                  <Button variant="outline-primary" className="py-1 px-3 lh-1-5 text-small">
                    Details
                  </Button>
                  <Button variant="outline-success" className="py-1 px-3 lh-1-5 ms-1 text-small">
                    Pay
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
          <Card className="mb-2 sh-17 sh-sm-8">
            <Card.Body className="py-0">
              <Row className="h-100 align-content-center">
                <Col xs="12" sm="auto" className="mb-2 mb-sm-0 text-center text-sm-start">
                  <CsLineIcons icon="science" className="text-primary" />
                </Col>
                <Col xs="12" className="col-sm mb-3 mb-sm-0 text-center text-sm-start">
                  <div className="text-alternate">Dr.sairam</div>
                </Col>
                <Col xs="12" className="col-sm d-flex justify-content-center justify-content-sm-end">
                  <Button variant="outline-primary" className="py-1 px-3 lh-1-5 text-small">
                    Details
                  </Button>
                  <Button variant="outline-success" className="py-1 px-3 lh-1-5 ms-1 text-small">
                    Pay
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
          <Card className="mb-2 sh-17 sh-sm-8">
            <Card.Body className="py-0">
              <Row className="h-100 align-content-center">
                <Col xs="12" sm="auto" className="mb-2 mb-sm-0 text-center text-sm-start">
                  <CsLineIcons icon="science" className="text-primary" />
                </Col>
                <Col xs="12" className="col-sm mb-3 mb-sm-0 text-center text-sm-start">
                  <div className="text-alternate">Dr.Harini</div>
                </Col>
                <Col xs="12" className="col-sm d-flex justify-content-center justify-content-sm-end">
                  <Button variant="outline-primary" className="py-1 px-3 lh-1-5 text-small">
                    Details
                  </Button>
                  <Button variant="outline-success" className="py-1 px-3 lh-1-5 ms-1 text-small">
                    Pay
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
          <Card className="sh-17 sh-sm-8">
            <Card.Body className="py-0">
              <Row className="h-100 align-content-center">
                <Col xs="12" sm="auto" className="mb-2 mb-sm-0 text-center text-sm-start">
                  <CsLineIcons icon="science" className="text-primary" />
                </Col>
                <Col xs="12" className="col-sm mb-3 mb-sm-0 text-center text-sm-start">
                  <div className="text-alternate">Dr Rajesh</div>
                </Col>
                <Col xs="12" className="col-sm d-flex justify-content-center justify-content-sm-end">
                  <Button variant="outline-primary" className="py-1 px-3 lh-1-5 text-small">
                    Details
                  </Button>
                  <Button variant="outline-success" className="py-1 px-3 lh-1-5 ms-1 text-small">
                    Pay
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <h2 className="small-title">Doctors</h2>
      <Row className="row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xxl-6 g-2">
        {limitedDoctors.map((doctor) => {
          console.log(doctor.Specilization);
          return (
            <Col key={doctor.DoctorId} className="mb-3">
              <Card className="h-100" d-flex flex-column>
                <Card.Body className="text-center">
                  <div className="sw-13 position-relative mb-3 mx-auto">
                    <img
                      src={doctor.ProfilePic || defaultDoctorImage}
                      className="img-fluid rounded-xl"
                      alt="Doctor"
                      style={{ height: '150px', objectFit: 'cover', width: '100%' }}
                    />
                  </div>
                  <NavLink to="#" className="mb-3  body-link">
                    {doctor.Doctor_Name || 'NA'}
                  </NavLink>
                  <div className="text-muted text-medium mb-2">{doctor.Specilization ? doctor.Specilization : 'Not Available'}</div>
                  <Rating
                    initialRating={doctor.Rating || 0}
                    readonly
                    emptySymbol={<i className="cs-star text-primary" />}
                    fullSymbol={<i className="cs-star-full text-primary" />}
                  />
                  <div className="text-muted d-inline-block text-small align-text-top">(572)</div>
                  <div className="d-flex flex-row justify-content-between w-100 w-sm-50 w-xl-100 mt-4">
                    <NavLink to={`/courses/detail/${doctor.DoctorId}`} className="btn btn-outline-primary w-100 me-1 btn-sm">
                      Book a Session
                    </NavLink>
                    <Button variant="outline-primary" className="btn-icon btn-icon-only" size="sm">
                      <CsLineIcons icon="more-horizontal" />
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </>
  );
};

export default SchoolDashboard;

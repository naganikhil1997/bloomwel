import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import Rating from 'react-rating';
import HtmlHead from 'components/html-head/HtmlHead';
import BreadcrumbList from 'components/breadcrumb-list/BreadcrumbList';
import CsLineIcons from 'cs-line-icons/CsLineIcons';

const InstructorList = () => {
  const title = 'View all Doctors';
  const description = 'Elearning Portal Instructors List Page';

  const breadcrumbs = [{ to: '', text: 'Home' }];

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  const accessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJhcGlfYWRtaW4iLCJDdXN0b21PYmplY3RDYW5CZUFkZGVkSGVyZSJdLCJuYmYiOjE3NTg2MjMxMjIsImV4cCI6MTc1OTIyNzkyMiwiaWF0IjoxNzU4NjIzMTIyfQ.yAMzC-D-w9EnDqAfUuv41q20Xc6FOKw6-PmKTgB3DDw';


  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/DoctorOperations', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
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
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Raw API response:', data); 
        if (data && data.document) {
          try {
            const parsedDocument = JSON.parse(data.document);
            console.log('Parsed document:', parsedDocument); 
            console.log('Doctors data:', parsedDocument.Table); 
            setDoctors(parsedDocument.Table || []);
          } catch (parseError) {
            console.error('Error parsing document:', parseError);
            setFetchError('Failed to parse data');
            setDoctors([]);
          }
        } else {
          setDoctors([]);
        }
      } catch (error) {
        console.error('Error fetching doctors:', error);
        setFetchError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (fetchError) return <div>Error: {fetchError}</div>;
  if (doctors.length === 0) return <div>No doctors found.</div>;

  return (
    <>
      <HtmlHead title={title} description={description} />
      <div className="page-title-container">
        <Row>
          <Col md="7">
            <h1 className="mb-0 pb-0 display-4">{title}</h1>
            <BreadcrumbList items={breadcrumbs} />
          </Col>
        </Row>
      </div>

      <Row className="row-cols-1 row-cols-sm-2 row-cols-xl-3 row-cols-xxl-4 g-3">
        {doctors.map((doctor) => (
          <Col key={doctor.DoctorId}>
            <Card className="h-100">
              <Card.Body className="text-center">
                <div className="sw-13 position-relative mb-3 mx-auto h-25">
                  <img src={doctor.ProfilePic || '/img/profile/profile-1.webp'} className="img-fluid rounded-xl" alt="thumb" />
                </div>
                <NavLink to={`/instructor/detail/${doctor.DoctorId}`} className="mb-3 body-link">
                  {doctor.Doctor_Name}
                </NavLink>
                <div className="text-muted text-medium mb-2">{doctor.Specilization || 'N/A'}</div>
                <Rating
                  className="mb-2"
                  initialRating={doctor.Rating || 0}
                  readonly
                  emptySymbol={<i className="cs-star text-primary" />}
                  fullSymbol={<i className="cs-star-full text-primary" />}
                />
                <div className="mb-1 text-muted sh-7">{doctor.Email || 'N/A'}</div>
                <Row className="g-0 align-items-center mb-1">
                  <Col xs="auto">
                    <div className="sw-3 sh-4 d-flex justify-content-center align-items-center">
                      <CsLineIcons icon="form-check" className="text-primary" />
                    </div>
                  </Col>
                </Row>
                <Row className="g-0 align-items-center mb-1">
                  <Col xs="auto">
                    <div className="sw-3 sh-4 d-flex justify-content-center align-items-center">
                      <CsLineIcons icon="clock" className="text-primary" />
                    </div>
                  </Col>
                  <Col className="ps-3">
                    <Row className="g-0">
                      <Col>
                        <div className="text-alternate sh-4 d-flex align-items-center lh-1-25">Sessions</div>
                      </Col>
                      <Col xs="auto">
                        <div className="sh-4 d-flex align-items-center text-alternate">{doctor.Sessions || 'N/A'}</div>
                      </Col>
                    </Row>
                  </Col>
                </Row>
                <Row className="g-0 align-items-center mb-1">
                  <Col xs="auto">
                    <div className="sw-3 sh-4 d-flex justify-content-center align-items-center">
                      <CsLineIcons icon="graduation" className="text-primary" />
                    </div>
                  </Col>
                  <Col className="ps-3">
                    <Row className="g-0">
                      <Col>
                        <div className="text-alternate sh-4 d-flex align-items-center lh-1-25">Dept Name</div>
                      </Col>
                      <Col xs="auto">
                        <div className="sh-4 d-flex align-items-center text-alternate">{doctor.Dept_Name || 0}</div>
                      </Col>
                    </Row>
                  </Col>
                </Row>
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
        ))}
      </Row>
      <Row>
        <Col xs="12" className="text-center mt-5">
          <Button variant="outline-primary" className="sw-30">
            Load More
          </Button>
        </Col>
      </Row>
    </>
  );
};

export default InstructorList;
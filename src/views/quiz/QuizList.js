import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Modal } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import HtmlHead from 'components/html-head/HtmlHead';
import BreadcrumbList from 'components/breadcrumb-list/BreadcrumbList';
import CsLineIcons from 'cs-line-icons/CsLineIcons';
import { DEFAULT_USER } from 'config'; 
import defaultDoctorImage from '../../assets/images/pres.jpg';

const QuizList = () => {
  const title = 'MedicalHistory';
  const description = 'Elearning Portal Quiz Result Page';
  const accessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJhcGlfYWRtaW4iLCJDdXN0b21PYmplY3RDYW5CZUFkZGVkSGVyZSJdLCJuYmYiOjE3NTg2MjMxMjIsImV4cCI6MTc1OTIyNzkyMiwiaWF0IjoxNzU4NjIzMTIyfQ.yAMzC-D-w9EnDqAfUuv41q20Xc6FOKw6-PmKTgB3DDw';
 // Replace with your actual access token

  const breadcrumbs = [
    { to: '',  },
  ];

  const [medicalHistory, setMedicalHistory] = useState(null);
  const [modalShow, setModalShow] = useState(false);

  useEffect(() => {
    const fetchMedicalHistory = async () => {
      try {
        const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/PatientOperations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            Json: JSON.stringify({
              PatientId: DEFAULT_USER.patientId,
            }),
            Condition: 'Get_MedicalHistory',
            Type: ''
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Network response was not ok: ${errorText}`);
        }

        const data = await response.json();
        const document = JSON.parse(data.document);
        if (document.Table && document.Table.length > 0) {
          setMedicalHistory(document.Table[0]);
        }
      } catch (error) {
        console.error('Error fetching medical history:', error);
      }
    };

    fetchMedicalHistory();
  }, []);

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

      <Row className="d-none d-lg-flex mb-3 g-0 custom-sort">
        <Col xs="auto">
          <div className="sw-lg-16 sh-1" />
        </Col>
        <Col>
          <Row className="gx-2 px-5">
            <Col xs="5">
              <div className="text-muted text-small cursor-pointer sort">DOCTOR NAME</div>
            </Col>
            <Col xs="3">
              <div className="text-muted text-small cursor-pointer sort">DIAGNOSIS DATE</div>
            </Col>
            <Col xs="2">
              <div className="text-muted text-small cursor-pointer sort">MEDICAL CONDITION</div>
            </Col>
            <Col xs="2" className="text-end">
              <div className="text-muted text-small cursor-pointer sort">NOTES</div>
            </Col>
          </Row>
        </Col>
      </Row>
      
      <Row className="g-3 mb-5">
        <Col sm="6" lg="12">
          <Card onClick={() => setModalShow(true)}>
            <Row className="g-0 h-auto sh-lg-12">
              <Col xs="12" lg="auto" className="h-100">
                <img 
                  src={medicalHistory?.ProfilePic || "/img/product/small/product-1.webp"} 
                  alt="profile" 
                  className="card-img card-img-horizontal-lg sh-18 sw-lg-16 h-lg-100" 
                />
              </Col>
              <Col xs="12" className="col-lg p-0 h-100">
                <Card.Body className="h-100">
                  <Row className="gx-2 d-flex h-100 align-items-lg-center">
                    <Col lg="5" className="mb-2 mb-lg-1">
                      <NavLink to="#" className="stretched-link body-link">
                        <div className="lh-1-5 mb-0">
                          {medicalHistory ? medicalHistory.Doctor_Name : 'Loading...'}
                        </div>
                      </NavLink>
                    </Col>
                    <Col lg="3">
                      <Row className="gx-2 align-items-center">
                        <Col xs="auto" className="d-lg-none">
                          <div className="sw-3 sh-4 d-flex justify-content-center align-items-center">
                            <CsLineIcons icon="clock" className="text-primary" />
                          </div>
                        </Col>
                        <Col lg="12" className="col">
                          <Row className="g-0">
                            <Col className="d-lg-none">
                              <div className="text-alternate sh-4 d-flex align-items-center lh-1-25">Diagnosis Date</div>
                            </Col>
                            <Col xs="auto" lg="12">
                              <div className="sh-4 d-flex align-items-center text-alternate">
                                {medicalHistory ? new Date(medicalHistory.DiagnosisDate).toLocaleDateString() : 'Loading...'}
                              </div>
                            </Col>
                          </Row>
                        </Col>
                      </Row>
                    </Col>
                    <Col lg="2">
                      <Row className="gx-2 align-items-center">
                        <Col xs="auto" className="d-lg-none">
                          <div className="sw-3 sh-4 d-flex justify-content-center align-items-center">
                            <CsLineIcons icon="form-check" className="text-primary" />
                          </div>
                        </Col>
                        <Col lg="12" className="col">
                          <Row className="g-0">
                            <Col className="d-lg-none">
                              <div className="text-alternate sh-4 d-flex align-items-center lh-1-25">Medical Condition</div>
                            </Col>
                            <Col xs="auto" lg="12">
                              <div className="sh-4 d-flex align-items-center text-alternate">
                                {medicalHistory ? medicalHistory.MedicalCondition : 'Loading...'}
                              </div>
                            </Col>
                          </Row>
                        </Col>
                      </Row>
                    </Col>
                    <Col lg="2">
                      <Row className="gx-2 align-items-center">
                        <Col xs="auto" className="d-lg-none">
                          <div className="sw-3 sh-4 d-flex justify-content-center align-items-center">
                            <CsLineIcons icon="badge" className="text-primary" />
                          </div>
                        </Col>
                        <Col lg="12" className="col">
                          <Row className="g-0">
                            <Col className="d-lg-none">
                              <div className="text-alternate sh-4 d-flex align-items-center lh-1-25">Notes</div>
                            </Col>
                            <Col xs="auto" lg="12">
                              <div className="sh-4 d-flex align-items-center text-alternate justify-content-lg-end">
                                {medicalHistory ? medicalHistory.Notes : 'Loading...'}
                              </div>
                            </Col>
                          </Row>
                        </Col>
                      </Row>
                    </Col>
                  </Row>
                </Card.Body>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      <Modal
  show={modalShow}
  onHide={() => setModalShow(false)}
  size="lg"
  aria-labelledby="contained-modal-title-vcenter"
  centered
>
  <Modal.Header closeButton>
    <Modal.Title id="contained-modal-title-vcenter" className="small-title">
      {DEFAULT_USER.name}-prescription
    </Modal.Title>
  </Modal.Header>

  <Modal.Body>
    <Row>
      {/* Column for the medical details */}
      <Col md={8}>
        <h4 className="small-title">
          Recommended by {medicalHistory ? medicalHistory.Doctor_Name : 'Loading...'}
        </h4>
        <h6 className="small-title">Medical Condition:</h6>
        <h6>1. {medicalHistory ? medicalHistory.MedicalCondition : 'Loading...'}</h6>
        <h6 className="small-title">Diagnosis Date:</h6>
        <h6>{medicalHistory ? new Date(medicalHistory.DiagnosisDate).toLocaleDateString() : 'Loading...'}</h6>
        <h6 className="small-title">Treatment Details:</h6>
        <h6>1. {medicalHistory ? medicalHistory.TreatmentDetails : 'Loading...'}</h6>
        <h6 className="small-title">Blood Pressure:</h6>
        <h6>{medicalHistory ? medicalHistory.BloodPressure : 'Loading...'}</h6>
        <h6 className="small-title">Pulse:</h6>
        <h6>{medicalHistory ? medicalHistory.Pulse : 'Loading...'}</h6>
        <h6 className="small-title">Notes:</h6>
        <h6>{medicalHistory ? medicalHistory.Notes : 'Loading...'}</h6>
      </Col>

      {/* Column for the image */}
      <Col md={4}>
        <img 
          src= {defaultDoctorImage} 
          alt="Doctor" 
          className="img-fluid rounded" 
          style={{ maxHeight: '250px', objectFit: 'cover' }}
        />
      </Col>
    </Row>
  </Modal.Body>

  <Modal.Footer>
    <Button onClick={() => setModalShow(false)}>Close</Button>
  </Modal.Footer>
</Modal>

    </>
  );
};

export default QuizList;

import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import Rating from 'react-rating';
import HtmlHead from 'components/html-head/HtmlHead';
import BreadcrumbList from 'components/breadcrumb-list/BreadcrumbList';
import CsLineIcons from 'cs-line-icons/CsLineIcons';
import Glide from 'components/carousel/Glide';
import defaultDoctorImage from '../../assets/images/doctor_img.jpg';

const ElearningDashboard = () => {
  const title = 'Patient Dashboard';
  const description = 'View popular doctors on the platform.';
  const breadcrumbs = [{ to: '', label: 'Home' }];

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const accessToken =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJhcGlfYWRtaW4iLCJDdXN0b21PYmplY3RDYW5CZUFkZGVkSGVyZSJdLCJuYmYiOjE3NTg2MjMxMjIsImV4cCI6MTc1OTIyNzkyMiwiaWF0IjoxNzU4NjIzMTIyfQ.yAMzC-D-w9EnDqAfUuv41q20Xc6FOKw6-PmKTgB3DDw';

  const storedUser = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/DoctorOperations', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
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
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        if (data && data.document) {
          const parsedDocument = JSON.parse(data.document);
          setDoctors(parsedDocument.Table || []);
        }
      } catch (error) {
        setFetchError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (fetchError) return <div>Error: {fetchError}</div>;
  if (doctors.length === 0) return <div>No doctors found</div>;

  const doctorsToShow = showAll ? doctors : doctors.slice(0, 5);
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
    

     

      
      <h2 className="small-title">Overview</h2>
      <Row className="gx-2">
        <Col xs="12" className="p-0">
          <Glide
            noControls
            options={{
              gap: 0,
              rewind: false,
              bound: true,
              perView: 6,
              breakpoints: {
                600: { perView: 1 },
                1400: { perView: 2 },
                1900: { perView: 4 },
                3840: { perView: 5 },
              },
            }}
          >
            <Glide.Item>
              <Card className="mb-5 sh-25">
                <Card.Body className="text-center align-items-center d-flex flex-column justify-content-between">
                 
                    
                 <img src="/img/profile/wallet.png" alt="wallet" style={{width:'25%', height:'49%'}} />

                  <p className="card-text mb-0 d-flex" style={{ fontSize: 'larger', fontWeight: 'bold' }}>Wallet</p>
                  <p className="text-center mb-0 d-flex text-primary">₹750.90</p>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div
                      style={{
                        display: 'inline-block',
                        backgroundColor: '#e5f8ff',
                        padding: '4px 8px',
                        borderRadius: '10px',
                        fontSize: '14px',
                        color: '#00a8ff',
                        fontWeight: 'bold',
                        textAlign: 'center',
                      }}
                    >
                      <span style={{ fontSize: '12px', verticalAlign: 'middle' }}>&#x2191;</span> 13%
                    </div>
                    <span style={{ marginLeft: '8px', fontSize: '14px', color: '#6c757d' }}>Since last month</span>
                  </div>
                  
                </Card.Body>
              </Card>
            </Glide.Item>
            
            <Glide.Item>
              <Card className="mb-5 sh-25">
                <Card.Body className="text-center align-items-center d-flex flex-column justify-content-between">
                 
                  <img src="/img/profile/consultation.png" alt="wallet" style={{width:'25%', height:'60%'}} />
                  <p className="card-text mb-0 d-flex" style={{ fontStyle:'larger', fontWeight:'bold'}}>Consultations</p>
                  <p className="text-center mb-0 d-flex text-primary">215</p>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div
                      style={{
                        display: 'inline-block',
                        backgroundColor: '#e5f8ff',
                        padding: '4px 8px',
                        borderRadius: '67px',
                        fontSize: '14px',
                        color: '#00a8ff',
                        fontWeight: 'bold',
                        textAlign: 'center',
                      }}
                    >
                      <span style={{ fontSize: '12px', verticalAlign: 'middle' }}>&#x2191;</span> 30%
                    </div>
                    <span style={{ marginLeft: '8px', fontSize: '14px', color: '#6c757d' }}>Since last month</span>
                  </div>
                </Card.Body>
              </Card>
            </Glide.Item>
            <Glide.Item>
              <Card className="mb-5 sh-25">
                <Card.Body className="text-center align-items-center d-flex flex-column justify-content-between">
                
                  <img src='/img/profile/transcation.png' alt='transcation' style={{ width:'23%', height:'57%' }}/>
                  <p className="card-text mb-0 d-flex" style={{ fontStyle:'larger', fontWeight:'bold' }}>Transactions</p>
                  <p className="text-center mb-0 d-flex text-primary">1.400%</p>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div
                      style={{
                        display: 'inline-block',
                        backgroundColor: '#ffd6e0',
                        padding: '4px 8px',
                        borderRadius: '67px',
                        fontSize: '14px',
                        color: '#FF0000',
                        fontWeight: 'bold',
                        textAlign: 'center',
                      }}
                    >
                      <span style={{ fontSize: '12px', verticalAlign: 'middle' }}>&#x2193;</span> -6%
                    </div>
                    <span style={{ marginLeft: '8px', fontSize: '14px', color: '#6c757d' }}>Since last month</span>
                  </div>
                </Card.Body>
              </Card>
            </Glide.Item>
            <Glide.Item>
              <Card className="mb-5 sh-25">
                <Card.Body className="text-center align-items-center d-flex flex-column justify-content-between">
                  
                  <img src='/img/profile/progress.png' alt='progress' style={{width:'25%',height:'50%'}}/>
                  <p className="card-text mb-0 d-flex" style={{fontStyle:'larger', fontWeight:'bold'}}>Progress</p>
                  <p className="text-center mb-0 d-flex text-primary">95%</p>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div
                      style={{
                        display: 'inline-block',
                        backgroundColor: '#e5f8ff',
                        padding: '4px 8px',
                        borderRadius: '67px',
                        fontSize: '14px',
                        color: '#00a8ff',
                        fontWeight: 'bold',
                        textAlign: 'center',
                      }}
                    >
                      <span style={{ fontSize: '12px', verticalAlign: 'middle' }}>&#x2191;</span> 10%
                    </div>
                    <span style={{ marginLeft: '8px', fontSize: '14px', color: '#6c757d' }}>Since last month</span>
                  </div>
                </Card.Body>
              </Card>
            </Glide.Item>
           
          </Glide> 
        </Col>
      </Row>
     

      <Row>
        
        <h2 className="small-title">Patient Profile</h2>

        <Col xl="4" className="mb-5">
          <Card className="h-100 hover-scale-up">
            <Card.Body>
              <Row className="g-2 relative">
                <Col xs="6" xl="6" className="sh-19">
                  <Card className="h-100 hover-scale-up">
                    <Card.Body className="text-center">
                      <NavLink to="#">
                       
                      <img src="/img/profile/gender.png" alt="Gender Icon" style={{ width: 20, height: 'auto', marginLeft: 73, marginTop: 8, position: "absolute", top: 0, left: 10 }} />


                      <p className="heading mt-3 text-body" style={{ fontSize: 'larger', fontWeight: 'bold' }}>Gender</p>

                        <div className="heading mt-3 text-body">{storedUser?.Gender}</div>
                      </NavLink>
                    </Card.Body>
                  </Card>
                </Col>
                <Col xs="6" xl="6" className="sh-19">
                  <Card className="h-100 hover-scale-up">
                    <Card.Body className="text-center">
                      <NavLink to="#">
                        <img src='/img/profile/mobile.png' alt='mobile' style={{ width:'30px',height:'30px', marginLeft: 73, marginTop: 8, position: "absolute", top: 0, left: 10  }}/>
                        <p className="heading mt-3 text-body" style={{ fontWeight: 'bold' }}>Mobile Number</p>
                        <div className="heading mt-3 text-body">{storedUser?.Mobile}</div>
                      </NavLink>
                    </Card.Body>
                  </Card>
                </Col>
                <Col xs="6" xl="6" className="sh-19">
                  <Card className="h-100 hover-scale-up">
                    <Card.Body className="text-center">
                      <NavLink to="#">
                      <img src='/img/profile/dob.png' alt='dob' style={{ width:'30px', height:'30px', marginLeft: 73, marginTop: 8, position: "absolute", top: 0, left: 10 }}/>
                  
                        <div className="mt-3">

                        <p className="heading  text-body" style={{ fontSize: 'larger', fontWeight: 'bold' }}>DOB</p>
                        <div className="heading  text-body" style={{ whiteSpace: 'nowrap', width: '100%', textAlign: 'center',  }}>{storedUser?.DOB?.split('T')[0]}</div>
                        </div>
                    
                      </NavLink>
                    </Card.Body>
                  </Card>
                </Col>
                <Col xs="6" xl="6" className="sh-19">
                  <Card className="h-100 hover-scale-up">
                    <Card.Body className="text-center">
                      <NavLink to="#">
                        <img src='/img/profile/email.png' alt='email' style={{ width:'30px',height:'30px', marginLeft: 73, marginTop: 8, position: "absolute", top: 0, left: 10 }}/>
                        <p className="heading mt-3 text-body" style={{ fontSize: 'larger', fontWeight: 'bold' }}>Email</p>
                        <div className="heading mt-3 text-body" style={{ whiteSpace:'nowrap', width: '100%'}}>{storedUser?.Email} </div>
                      </NavLink>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

      

       
        <Col xl="4" className="mb-5">
          <Card className="h-100 hover-scale-up">
            <Card.Body>
              <Row className="g-2">
                <Col xs="6" xl="6" className="sh-19">
                  <Card className="h-100 hover-scale-up">
                    <Card.Body className="text-center">
                      <NavLink to="#">
                      <img src='/img/profile/employee.png' alt='mobile' style={{ width:'30px',height:'30px', marginLeft: 73, marginTop: 8, position: "absolute", top: 0, left: 10  }}/>
                        <p className="heading mt-3 text-body" style={{ fontSize: 'larger', fontWeight: 'bold' }}>Occupation</p>
                        <div className="heading mt-3 text-body">{storedUser?.Occupation}</div>
                      </NavLink>
                    </Card.Body>
                  </Card>
                </Col>
                <Col xs="6" xl="6" className="sh-19">
                  <Card className="h-100 hover-scale-up">
                    <Card.Body className="text-center">
                      <NavLink to="#">
                      <img src='/img/profile/home.png' alt='mobile' style={{ width:'30px',height:'30px', marginLeft: 73, marginTop: 8, position: "absolute", top: 0, left: 10  }}/>
                        <p className="heading mt-3 text-body" style={{ fontSize: 'larger', fontWeight: 'bold' }}>Home Address</p>
                        <div className="heading mt-3 text-body">{storedUser?.Address}</div>
                      </NavLink>
                    </Card.Body>
                  </Card>
                </Col>
                <Col xs="6" xl="6" className="sh-19">
                  <Card className="h-100 hover-scale-up">
                    <Card.Body className="text-center">
                      <NavLink to="#">
                      <img src='/img/profile/height.png' alt='email' style={{ width:'30px',height:'30px', marginLeft: 73, marginTop: 8, position: "absolute", top: 0, left: 10 }}/>
                        <p className="heading mt-3 text-body" style={{ fontSize: 'larger', fontWeight: 'bold' }}>Height</p>
                        <div className="heading mt-3 text-body">{storedUser?.Height}</div>
                      </NavLink>
                    </Card.Body>
                  </Card>
                </Col>
                <Col xs="6" xl="6" className="sh-19">
                  <Card className="h-100 hover-scale-up">
                    <Card.Body className="text-center">
                      <NavLink to="#">
                      <img src='/img/profile/weight.png' alt='email' style={{ width:'30px',height:'30px', marginLeft: 73, marginTop: 8, position: "absolute", top: 0, left: 10 }}/>
                        <p className="heading mt-3 text-body" style={{ fontSize: 'larger', fontWeight: 'bold' }}>Weight</p>
                        <div className="heading mt-3 text-body">{storedUser?.Weight}</div>
                      </NavLink>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
       

   
        <Col xl="4" className="mb-5">
          <Card className="h-100 hover-scale-up">
            <Card.Body className="d-flex align-items-center justify-content-center h-100">
              <div className="text-center">
                <img src={storedUser?.ProfilePic || '/img/profile/profile-11.webp'} className="theme-filter mb-3 rounded-circle" alt="launch" style={{ width: '194px', height: '190px' }} />
                <p className="mb-3" style={{ fontSize: 'larger', fontWeight: 'bold' }}>{storedUser?.Patient_Name}</p>
                <Button variant="primary" className="btn-icon btn-icon-start mt-3 pb stretched-link">
                  <CsLineIcons icon="chevron-right" className="text-primary" />
                  <span>{storedUser?.Email}</span>
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        
      </Row>

     
      <h2 className="small-title">Doctors</h2>
      <Row className="row-cols-1 row-cols-md-2 row-cols-xl-5 g-2">
        {doctorsToShow.map((doctor) => (
          <Col key={doctor.DoctorId}>
            <Card className="h-100">
              <Card.Img
                src={doctor.ProfilePic || defaultDoctorImage}
                className="img-fluid rounded-xl"
                alt="Doctor"
                style={{ height: '200px', objectFit: 'cover', width: '50%', objectPosition: 'top', margin: '0 auto', marginTop: '20px' }}
              />
              <Card.Body>
                <h5 className="heading mb-0" >
                  <NavLink to={`/courses/detail/${doctor.DoctorId}`} className="body-link stretched-link">
                    {doctor.Doctor_Name}
                  </NavLink>
                </h5>
              </Card.Body>
              <Card.Footer className="border-0 pt-0">
                <div className="text-muted text-medium mb-2">
                  {doctor.Specialization || 'N/A'} {/* Corrected property name */}
                </div>
                <div className="mb-2">
                  <Rating
                    initialRating={doctor.Rating}
                    readonly
                    emptySymbol={<i className="cs-star text-primary" />}
                    fullSymbol={<i className="cs-star-full text-primary" />}
                  />
                  <div className="text-muted d-inline-block text-small align-text-top ms-1">({doctor.Reviews})</div>
                </div>
                <div className="d-flex flex-row justify-content-between w-100 w-sm-50 w-xl-100 mt-4">
                  <NavLink to={`/courses/detail/${doctor.DoctorId}`} className="btn btn-outline-primary w-100 me-1 btn-sm">
                    Book a Session
                  </NavLink>
                  <Button variant="outline-primary" className="btn-icon btn-icon-only" size="sm">
                    <CsLineIcons icon="more-horizontal" />
                  </Button>
                </div>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="mt-4 text-center">
        <NavLink to="/courses/explore">
          <Button variant="primary">
            View All <CsLineIcons icon="chevron-right" />
          </Button>
        </NavLink>
      </div>
     
    </>
  );
};

export default ElearningDashboard;
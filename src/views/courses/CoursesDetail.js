import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { NavLink, useParams } from 'react-router-dom';
import HtmlHead from 'components/html-head/HtmlHead';
import BreadcrumbList from 'components/breadcrumb-list/BreadcrumbList';
import CsLineIcons from 'cs-line-icons/CsLineIcons';
import { DEFAULT_USER } from 'config';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const CoursesDetail = () => {
  const title = 'Doctor Detail';
  const description = 'Elearning Portal Instructor Detail Page';

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [slot, setSlot] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState(new Date());

  const { id } = useParams();

  const breadcrumbs = [
    { to: '', text: 'Home' },
    { to: 'instructor/list', text: 'Instructors' },
  ];

  const accessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJhcGlfYWRtaW4iLCJDdXN0b21PYmplY3RDYW5CZUFkZGVkSGVyZSJdLCJuYmYiOjE3NTg2MjMxMjIsImV4cCI6MTc1OTIyNzkyMiwiaWF0IjoxNzU4NjIzMTIyfQ.yAMzC-D-w9EnDqAfUuv41q20Xc6FOKw6-PmKTgB3DDw';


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
            Json: JSON.stringify({ DoctorId: '' }),
            Condition: 'Get_Doctors',
            Type: '',
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const parsedDocument = data.document ? JSON.parse(data.document) : {};

        if (parsedDocument && Array.isArray(parsedDocument.Table)) {
          const matchedDoctor = parsedDocument.Table.find((doc) => doc.DoctorId === id);
          setDoctor(matchedDoctor || null);
        } else {
          setFetchError('No doctor data available');
        }
      } catch (error) {
        console.error('Error fetching doctors:', error);
        setFetchError('Error fetching doctor data');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [id, accessToken]);

  useEffect(() => {
    const fetchSlots = async () => {
      try {
        const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/DoctorOperations', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            Json: JSON.stringify({ DoctorId: id }),
            Condition: 'Get_DoctorAvailability',
            Type: '',
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        if (data && data.document) {
          try {
            const parsedDocument = JSON.parse(data.document);
            setSlot(parsedDocument.Table || []);
          } catch (parseError) {
            console.error('Error parsing document:', parseError);
            setFetchError('Failed to parse data');
          }
        } else {
          setSlot([]);
        }
      } catch (error) {
        console.error('Error fetching slots:', error);
        setFetchError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSlots();
  }, [id, accessToken]);

  const handleSlotClick = (slotItem) => {
    setSelectedSlot(slotItem); 
  };

  const bookAppointment = async () => {
    if (!selectedSlot) {
      console.error('No slot selected!');
      return; 
    }

    const appointmentData = {
      PatientId: DEFAULT_USER.patientId, 
      DoctorId: id,
      AppointmentDate: appointmentDate.toISOString().split('T')[0], 
      Status: 'Pending',
      AppointmentTime: selectedSlot.StartTime, 
      AvailabilityId: selectedSlot.AvailabilityId,
    };

    try {
      const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/PatientOperations', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          Json: JSON.stringify(appointmentData),
          Condition: 'insert_AppointmentHistory',
          Type: '',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Appointment response:', data);
      
    } catch (error) {
      console.error('Error creating appointment:', error);
      
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (fetchError) {
    return <div>Error: {fetchError}</div>;
  }

  const buttonStyle = {
    backgroundColor: '#A772CB',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '20px',
    cursor: 'pointer',
  };

  console.log(slot)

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

      <Row className="g-5">
        <Col xl="4" xxl="3">
          <h2 className="small-title">About</h2>
          <Card>
            <Card.Body className="mb-n5">
              <div className="d-flex align-items-center flex-column mb-5">
                <div className="mb-5 d-flex align-items-center flex-column">
                  <div className="sw-13 position-relative mb-3">
                    <img
                      src={doctor?.ProfilePic || '/img/profile/profile-6.webp'}
                      className="img-fluid rounded-xl"
                      alt="Doctor Profile"
                    />
                  </div>
                  <div className="h5 mb-0">{doctor?.Doctor_Name || 'NA'}</div>
                  <div className="text-muted mb-2">{doctor?.Education || 'NA'}</div>
                </div>
                <div className="d-flex flex-row justify-content-between w-100 w-sm-50 w-xl-100">
                  <Button variant="primary" className="w-100 me-2">
                    Book a Session
                  </Button>
                  <Button variant="outline-primary" className="w-100 me-2">
                    Chat Now
                  </Button>
                </div>
              </div>
              <div className="mb-5">
                <p className="text-small text-muted mb-2">ABOUT ME</p>
                <p>{doctor?.About || 'No Details Available'}</p>
              </div>
              <div className="mb-5">
                <p className="text-small text-muted mb-2">CONTACT</p>
                <NavLink to="#" className="d-block body-link mb-1">
                  <CsLineIcons icon="screen" className="me-2" size="17" />
                  <span className="align-middle">{doctor?.Designation || 'NA'}</span>
                </NavLink>
                <NavLink to="#" className="d-block body-link mb-1">
                  <CsLineIcons icon="phone" className="me-2" size="17" />
                  <span className="align-middle">{doctor?.Mobile || 'NA'}</span>
                </NavLink>
                <NavLink to="#" className="d-block body-link">
                  <CsLineIcons icon="envelope" className="me-2" size="17" />
                  <span className="align-middle">{doctor?.Email || 'NA'}</span>
                </NavLink>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xl="8" xxl="9">
          <h2 className="small-title">Slots</h2>
          <div
            className="booking-container"
            style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', margin: 'auto', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}
          >
            <div className="time-slots">
              <h4 style={{ color: '#A772CB', marginBottom: '10px' }}>Time Slot</h4>
              <div className="" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '10px' }}>
              {slot[0]?.Result === 'False' ? <span style = {{font : 'bold', color: 'black'}}>No Slots Available</span> :  ( slot.map((slotItem) => (
                    <Button
                      key={slotItem.AvailabilityId}
                      style={{
                        backgroundColor: selectedSlot?.AvailabilityId === slotItem.AvailabilityId ? '#701a75' : ' #A772CB',
                        color: selectedSlot?.AvailabilityId === slotItem.AvailabilityId ? '#192657' : '#000',
                        border: 'none',
                        borderRadius: '5px',
                        padding: '10px',
                        cursor: 'pointer',
                      }}
                      onClick={() => handleSlotClick(slotItem)}
                    >
                      {slotItem.StartTime}
                    </Button>
                ))) 
              
              }
             

                {/* {slot.map((slotItem) => (
                    <Button
                      key={slotItem.AvailabilityId}
                      style={{
                        backgroundColor: selectedSlot?.AvailabilityId === slotItem.AvailabilityId ? '#701a75' : ' #A772CB',
                        color: selectedSlot?.AvailabilityId === slotItem.AvailabilityId ? '#192657' : '#000',
                        border: 'none',
                        borderRadius: '5px',
                        padding: '10px',
                        cursor: 'pointer',
                      }}
                      onClick={() => handleSlotClick(slotItem)}
                    >
                      {slotItem.StartTime}
                    </Button>
                ))} */}
              </div>
              <DatePicker
                selected={appointmentDate}
                onChange={(date) => setAppointmentDate(date)}
                dateFormat="yyyy/MM/dd"
                className="form-control mt-3"
              />
              <Button style={buttonStyle} onClick={bookAppointment} className="mt-3">
                Book Appointment
              </Button>
            </div>
          </div>
        </Col>
      </Row>
    </>
  );
};

export default CoursesDetail;

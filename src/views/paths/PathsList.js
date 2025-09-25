import React, { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import HtmlHead from 'components/html-head/HtmlHead';
import BreadcrumbList from 'components/breadcrumb-list/BreadcrumbList';

const PathsList = () => {
  const title = 'BlogSession';
  const description = 'Elearning Portal Paths List Page';
  const breadcrumbs = [{ to: '', text: 'Home' }];

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);


  const accessToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJTU2FwaV9hZG1pbiIsIkN1c3RvbU9iamVjdENhbkJlQWRkZWRIZXJlIl0sIm5iZiI6MTcyNzkzMzIxMywiZXhwIjoxNzI4NTM4MDEzLCJpYXQiOjE3Mjc5MzMyMTN9.y1P59gkAr7L8rWXDCf7WBDXRdnHR1kuR6ILbE7YbBTw';

  const fetchBlogData = async () => {
    const url = 'https://ssapi.meanhost.in/v1/api/SP/UserOperations';
    const payload = {
      BlogId: '',
    };

    console.log(
      'Payload being sent:',
      JSON.stringify({
        Json: JSON.stringify(payload),
        Condition: 'Get_Blogs',
        Type: '',
      })
    );

    try {
      console.log('Sending API request...');
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          Json: JSON.stringify(payload),
          Condition: 'Get_Blogs',
          Type: '',
        }),
      });

      console.log('Response Status:', response.status);
      console.log('Response Status Text:', response.statusText);

      const responseBodyText = await response.text();
      console.log('Response Body (Text):', responseBodyText);

      try {
        const responseBody = JSON.parse(responseBodyText);
        console.log('Parsed Response Body:', responseBody);

        if (responseBody.document) {
          try {
            const parsedData = JSON.parse(responseBody.document);
            console.log('Parsed Data:', parsedData);

            if (parsedData.Table && Array.isArray(parsedData.Table)) {
              
              const filteredBlogs = parsedData.Table.filter((blog) => blog.Img_Url && blog.Blog_title);
              setBlogs(filteredBlogs);
            } else {
              setApiError('No blogs data found.');
            }
          } catch (jsonError) {
            console.error('Error parsing document:', jsonError);
            setApiError('Error parsing response data.');
          }
        } else {
          setApiError('No document field in response.');
        }
      } catch (jsonError) {
        console.error('Error parsing response body:', jsonError);
        setApiError('Error parsing response body.');
      }
    } catch (error) {
      console.error('Error occurred:', error);
      setApiError(`Error occurred: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log('Component mounted, fetching blog data...');
    fetchBlogData();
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

      <h2 className="small-title">Popular Blogs</h2>
      <Row className="g-3 row-cols-1 row-cols-lg-2 row-cols-xxl-3 mb-5">
        {loading && (
          <Col className="text-center">
            <p>Loading...</p>
          </Col>
        )}

        {apiError && !loading && (
          <Col className="text-center">
            <p className="text-danger">{apiError}</p>
          </Col>
        )}

        {!loading && !apiError && blogs.length === 0 && (
          <Col className="text-center">
            <p>No blogs available.</p>
          </Col>
        )}

        {!loading &&
          !apiError &&
          blogs.length > 0 &&
          blogs.map((blog) => (
            <Col key={blog.Blog_id}>
              <Card className="h-100">
                <Card.Body
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '550px', 
                  }}
                >
                  <div className="text-center">
                    <img
                      src={blog.Img_Url || '/img/illustration/default-image.webp'}
                      className="theme-filter"
                      alt={blog.Imgalt_tag || 'Blog Image'}
                      style={{
                        width: '100%',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '9px',
                      }}
                    />
                    <div className="d-flex flex-column sh-5" style={{ marginTop: '15px' }}>
                      <NavLink to={`/paths/detail?blogId=${blog.Blog_id}`} className="heading stretched-link">
                        {blog.Blog_title || 'Untitled'}
                      </NavLink>
                    </div>
                  </div>
                  <div
                    className="text-muted text-center"
                    style={{
                      maxHeight: '60px', 
                      overflow: 'hidden', 
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {blog.ShortDesc || 'No description available.'}
                  </div>
                  <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end', padding: '10px 0' }}>
                    <NavLink
                      to={`/paths/detail/${blog.Blog_id}`}
                      style={{
                        display: 'inline-block',
                        backgroundColor: 'rgb(131 0 255 / 43%)', 
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '4px',
                        textDecoration: 'none',
                        fontSize: '16px',
                        textAlign: 'center',
                        lineHeight: '1.5',
                        cursor: 'pointer',
                      }}
                    >
                      Read More
                    </NavLink>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
      </Row>
    </>
  );
};

export default PathsList;

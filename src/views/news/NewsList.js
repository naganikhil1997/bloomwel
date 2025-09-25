import React, { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import HtmlHead from 'components/html-head/HtmlHead';
import BreadcrumbList from 'components/breadcrumb-list/BreadcrumbList';

const PathsList = () => {
  const title = 'News Section';
  const description = 'Elearning Portal Paths List Page';
  const breadcrumbs = [{ to: '', text: 'Home' }];

  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  const accessToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJhcGlfYWRtaW4iLCJDdXN0b21PYmplY3RDYW5CZUFkZGVkSGVyZSJdLCJuYmYiOjE3NTg2MjMxMjIsImV4cCI6MTc1OTIyNzkyMiwiaWF0IjoxNzU4NjIzMTIyfQ.yAMzC-D-w9EnDqAfUuv41q20Xc6FOKw6-PmKTgB3DDw';


  const fetchNewsData = async () => {
    const url = 'https://ssapi.meanhost.in/v1/api/SP/UserOperations';
    const payload = { NewsId: '' };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          Json: JSON.stringify(payload),
          Condition: 'Get_News',
          Type: '',
        }),
      });

      const responseBodyText = await response.text();

      try {
        const responseBody = JSON.parse(responseBodyText);

        if (responseBody.document) {
          try {
            const parsedData = JSON.parse(responseBody.document);

            if (parsedData.Table && Array.isArray(parsedData.Table)) {
              const filteredNews = parsedData.Table.filter((newsItem) => newsItem.Image_url && newsItem.Heading);
              setNews(filteredNews);
            } else {
              setApiError('No news data found.');
            }
          } catch (jsonError) {
            setApiError('Error parsing document.');
          }
        } else {
          setApiError('No document field in response.');
        }
      } catch (jsonError) {
        setApiError('Error parsing response body.');
      }
    } catch (error) {
      setApiError(`Error occurred: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNewsData();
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

      <h2 className="small-title">Popular News</h2>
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

        {!loading && !apiError && news.length === 0 && (
          <Col className="text-center">
            <p>No news available.</p>
          </Col>
        )}

        {!loading &&
          !apiError &&
          news.length > 0 &&
          news.map((newsItem) => (
            <Col key={newsItem.NewsId}>
              <Card className="h-100 d-flex flex-column">
                <Card.Body className="d-flex flex-column">
                  <div className="text-center flex-grow-1">
                    <img
                      src={newsItem.Image_url || '/img/illustration/default-image.webp'}
                      className="theme-filter"
                      alt={newsItem.Heading || 'News Image'}
                      style={{
                        width: '430px',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '9px',
                      }}
                    />
                    <div className="d-flex flex-column sh-5" style={{ marginTop: '15px' }}>
                      <NavLink to={`/news/detail?newsId=${newsItem.NewsId}`} className="heading stretched-link">
                        {newsItem.Heading || 'Untitled'}
                      </NavLink>
                    </div>
                  </div>
                  <div className="text-muted text-center">{newsItem.Short_Description || 'No description available.'}</div>
                  <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
                    <NavLink
                      to={`/news/detail/${newsItem.NewsId}`}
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

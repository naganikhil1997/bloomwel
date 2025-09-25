import React, { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import HtmlHead from 'components/html-head/HtmlHead';
import BreadcrumbList from 'components/breadcrumb-list/BreadcrumbList';


const NewsDetail = () => {
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const newsId = queryParams.get('newsId');

  const accessToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJhcGlfYWRtaW4iLCJDdXN0b21PYmplY3RDYW5CZUFkZGVkSGVyZSJdLCJuYmYiOjE3NTg2MjMxMjIsImV4cCI6MTc1OTIyNzkyMiwiaWF0IjoxNzU4NjIzMTIyfQ.yAMzC-D-w9EnDqAfUuv41q20Xc6FOKw6-PmKTgB3DDw';

  const title = news ? news.Heading : 'Material';
  const description = 'Elearning Portal News Page';
  const breadcrumbs = [{ to: '', text: 'Home' }];


  useEffect(() => {
    const fetchNewsDetails = async () => {
      setLoading(true);
      setError(null); 

      if (!newsId) {
        setError('No news ID provided.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/UserOperations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            Json: JSON.stringify({ NewsId: newsId }), 
            Condition: 'Get_News', 
            Type: '',
          }),
        });

        const responseBodyText = await response.text();
        console.log('Response body text:', responseBodyText);

        if (!responseBodyText) {
          throw new Error('Empty response from server.');
        }

        let responseBody;
        try {
          responseBody = JSON.parse(responseBodyText);
        } catch (jsonError) {
          throw new Error('Invalid JSON response.');
        }

        if (responseBody.document) {
          const newsData = JSON.parse(responseBody.document);
          const newsItem = newsData.Table.find(item => item.NewsId === parseInt(newsId, 10));
          
          if (newsItem) {
            setNews(newsItem); 
          } else {
            setError('News not found.');
          }
        } else {
          setError('Invalid response from server.');
        }
      } catch (catchError) {
        setError(`Error occurred: ${catchError.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsDetails();
  }, [newsId, location.search]); 

  return (
    <>
      <HtmlHead title={title} description={description} />
      <Row>
        <Col>
          <section className="scroll-section" id="title">
            <div className="page-title-container">
              <h1 className="mb-0 pb-0 display-4">{title}</h1>
              <BreadcrumbList items={breadcrumbs} />
            </div>
          </section>

          {loading && <p>Loading...</p>}
          {error && <p className="text-danger">{error}</p>}

          {!loading && !error && news && (
            <>
              <section className="scroll-section" id="chapter1">
                <h2 className="small-title">1. {news.Heading}</h2>
                <Card className="mb-5">
                  <Card.Body>
                    <div className="heading">{news.Heading}</div>
                    <p>{news.Description}</p>
                  </Card.Body>
                </Card>
              </section>

              <section className="scroll-section" id="chapter2">
                <h2 className="small-title">Short Description</h2>
                <Card className="mb-5">
                  <Card.Body>
                    <p>{news.Short_Description || 'No short description available.'}</p>
                  </Card.Body>
                </Card>
              </section>
            </>
          )}
        </Col>
        
      </Row>
    </>
  );
};

export default NewsDetail;

import React, { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import HtmlHead from 'components/html-head/HtmlHead';
import BreadcrumbList from 'components/breadcrumb-list/BreadcrumbList';
import Scrollspy from 'components/scrollspy/Scrollspy';

const Material = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const blogId = queryParams.get('blogId');

  const accessToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6WyJhcGlfYWRtaW4iLCJDdXN0b21PYmplY3RDYW5CZUFkZGVkSGVyZSJdLCJuYmYiOjE3NTg2MjMxMjIsImV4cCI6MTc1OTIyNzkyMiwiaWF0IjoxNzU4NjIzMTIyfQ.yAMzC-D-w9EnDqAfUuv41q20Xc6FOKw6-PmKTgB3DDw';

  const title = blog ? blog.Blog_title : 'Material';
  const description = 'Elearning Portal Material Page';
  const breadcrumbs = [{ to: '', text: 'Home' }];
  const scrollspyItems = [
    { id: 'title', text: 'Title' },
    { id: 'chapter1', text: 'Chapter 1' },
    { id: 'chapter2', text: 'Chapter 2' },
  ];

  useEffect(() => {
    const fetchBlogDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://ssapi.meanhost.in/v1/api/SP/UserOperations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            Json: JSON.stringify({ BlogId: blogId }),
            Condition: 'Get_Blogs',
            Type: '',
          }),
        });

        const responseBodyText = await response.text();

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
          const blogData = JSON.parse(responseBody.document);
          if (blogData.Table && blogData.Table.length > 0) {
            setBlog(blogData.Table[0]);
          } else {
            setError('Blog not found.');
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

    if (blogId) {
      fetchBlogDetails();
    } else {
      setError('No blog ID provided.');
      setLoading(false);
    }
  }, [blogId]);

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

          {!loading && !error && blog && (
            <>
              <section className="scroll-section" id="chapter1">
                <h2 className="small-title">1. {blog.Blog_title}</h2>
                <Card className="mb-5" body>
                  <div className="heading">{blog.Blog_title}</div>
                  <p>{blog.BlogDesc}</p>
                </Card>
              </section>

              <section className="scroll-section" id="chapter2">
                <h2 className="small-title">Short Description</h2>
                <Card className="mb-5" body>
                  <p>{blog.ShortDesc || 'No short description available.'}</p>
                </Card>
              </section>
            </>
          )}
        </Col>
        <Scrollspy items={scrollspyItems} />
      </Row>
    </>
  );
};

export default Material;

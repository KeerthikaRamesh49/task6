import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Row, Col, Container } from 'react-bootstrap';

const Dashboard = () => {
  const { user, hasAnyRole } = useAuth();

  if (!user) {
    return (
      <Container className="text-center mt-5">
        <h1>Welcome to Product & Buyer Management System</h1>
        <p>Please login or register to access the system.</p>
        <div className="mt-4">
          <Button as={Link} to="/login" variant="primary" className="me-3">
            Login
          </Button>
          <Button as={Link} to="/register" variant="outline-primary">
            Register
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <h1 className="mb-4">Dashboard</h1>
      <Row>
        <Col md={6} className="mb-4">
          <Card>
            <Card.Body>
              <Card.Title>Products</Card.Title>
              <Card.Text>
                Manage your product inventory. Add, edit, search, and view products.
              </Card.Text>
              <Button as={Link} to="/products" variant="primary">
                View Products
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {hasAnyRole('admin', 'seller') && (
          <Col md={6} className="mb-4">
            <Card>
              <Card.Body>
                <Card.Title>Buyers</Card.Title>
                <Card.Text>
                  Manage buyer information. Add, edit, and search buyer records.
                </Card.Text>
                <Button as={Link} to="/buyers" variant="primary">
                  View Buyers
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )}
      </Row>

      <Row>
        <Col md={12}>
          <Card>
            <Card.Body>
              <Card.Title>Quick Actions</Card.Title>
              <div className="d-flex gap-2 flex-wrap">
                <Button as={Link} to="/products/new" variant="success">
                  Add New Product
                </Button>
                {hasAnyRole('admin', 'seller') && (
                  <Button as={Link} to="/buyers/new" variant="success">
                    Add New Buyer
                  </Button>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
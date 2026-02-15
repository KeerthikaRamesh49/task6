import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import {
  Card, Button, Table, Form, Row, Col, InputGroup,
  Badge, Pagination, Alert, Spinner
} from 'react-bootstrap';
import { FaEdit, FaTrash, FaPlus, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';

const BuyerList = () => {
  const [buyers, setBuyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    city: '',
    state: '',
    country: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });

  const { hasAnyRole } = useAuth();

  const fetchBuyers = async (page = 1) => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page,
        limit: pagination.limit,
        search: searchTerm,
        ...filters
      });

      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (!params.get(key)) params.delete(key);
      });

      const response = await axios.get(`/api/buyers?${params}`);
      setBuyers(response.data.buyers);
      setPagination(response.data.pagination);
      setError('');
    } catch (error) {
      setError('Failed to fetch buyers');
      console.error('Error fetching buyers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasAnyRole('admin', 'seller')) {
      fetchBuyers();
    }
  }, [searchTerm, filters, hasAnyRole]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBuyers(1);
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handlePageChange = (page) => {
    fetchBuyers(page);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this buyer?')) {
      return;
    }

    try {
      await axios.delete(`/api/buyers/${id}`);
      toast.success('Buyer deleted successfully');
      fetchBuyers(pagination.page);
    } catch (error) {
      toast.error('Failed to delete buyer');
      console.error('Error deleting buyer:', error);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilters({
      city: '',
      state: '',
      country: ''
    });
    fetchBuyers(1);
  };

  if (!hasAnyRole('admin', 'seller')) {
    return (
      <Alert variant="danger">
        You don't have permission to access this page.
      </Alert>
    );
  }

  if (loading && buyers.length === 0) {
    return (
      <div className="text-center">
        <Spinner animation="border" />
        <p>Loading buyers...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Buyers</h2>
        <Button as={Link} to="/buyers/new" variant="primary">
          <FaPlus className="me-2" />
          Add Buyer
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      {/* Search and Filters */}
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleSearch}>
            <Row>
              <Col md={4}>
                <InputGroup>
                  <Form.Control
                    type="text"
                    placeholder="Search buyers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Button variant="outline-secondary" type="submit">
                    <FaSearch />
                  </Button>
                </InputGroup>
              </Col>
              <Col md={3}>
                <Form.Control
                  type="text"
                  placeholder="City"
                  name="city"
                  value={filters.city}
                  onChange={handleFilterChange}
                />
              </Col>
              <Col md={3}>
                <Form.Control
                  type="text"
                  placeholder="State"
                  name="state"
                  value={filters.state}
                  onChange={handleFilterChange}
                />
              </Col>
              <Col md={2}>
                <Form.Control
                  type="text"
                  placeholder="Country"
                  name="country"
                  value={filters.country}
                  onChange={handleFilterChange}
                />
              </Col>
            </Row>
            <Row className="mt-2">
              <Col>
                <Button variant="outline-secondary" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {/* Buyers Table */}
      <Card>
        <Card.Body>
          {buyers.length === 0 ? (
            <p className="text-center">No buyers found.</p>
          ) : (
            <>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Location</th>
                    <th>Total Spent</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {buyers.map((buyer) => (
                    <tr key={buyer._id}>
                      <td>{buyer.name}</td>
                      <td>{buyer.email}</td>
                      <td>{buyer.phone || 'N/A'}</td>
                      <td>
                        {buyer.address ? (
                          <>
                            {buyer.address.city && `${buyer.address.city}, `}
                            {buyer.address.state && `${buyer.address.state}, `}
                            {buyer.address.country}
                          </>
                        ) : 'N/A'}
                      </td>
                      <td>${buyer.totalSpent?.toFixed(2) || '0.00'}</td>
                      <td>
                        <Button
                          as={Link}
                          to={`/buyers/edit/${buyer._id}`}
                          variant="outline-primary"
                          size="sm"
                          className="me-2"
                        >
                          <FaEdit />
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDelete(buyer._id)}
                        >
                          <FaTrash />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="d-flex justify-content-center mt-3">
                  <Pagination>
                    <Pagination.First
                      onClick={() => handlePageChange(1)}
                      disabled={pagination.page === 1}
                    />
                    <Pagination.Prev
                      onClick={() => handlePageChange(pagination.page - 1)}
                      disabled={pagination.page === 1}
                    />

                    {[...Array(pagination.pages)].map((_, index) => {
                      const page = index + 1;
                      if (
                        page === 1 ||
                        page === pagination.pages ||
                        (page >= pagination.page - 2 && page <= pagination.page + 2)
                      ) {
                        return (
                          <Pagination.Item
                            key={page}
                            active={page === pagination.page}
                            onClick={() => handlePageChange(page)}
                          >
                            {page}
                          </Pagination.Item>
                        );
                      } else if (
                        page === pagination.page - 3 ||
                        page === pagination.page + 3
                      ) {
                        return <Pagination.Ellipsis key={page} />;
                      }
                      return null;
                    })}

                    <Pagination.Next
                      onClick={() => handlePageChange(pagination.page + 1)}
                      disabled={pagination.page === pagination.pages}
                    />
                    <Pagination.Last
                      onClick={() => handlePageChange(pagination.pages)}
                      disabled={pagination.page === pagination.pages}
                    />
                  </Pagination>
                </div>
              )}
            </>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default BuyerList;
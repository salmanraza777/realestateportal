import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Pagination,
} from '@mui/material';
import PropertyCard from '../components/PropertyCard';
import PropertyFilters from '../components/PropertyFilters';
import { propertiesAPI } from '../services/api';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({});
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 12,
    totalPages: 0,
    totalCount: 0,
  });

  const fetchProperties = async (searchFilters = {}, page = 1) => {
    setLoading(true);
    setError('');
    
    try {
      const params = {
        ...searchFilters,
        page,
        pageSize: pagination.pageSize,
      };
      
      const response = await propertiesAPI.getProperties(params);
      const data = response.data;
      
      setProperties(data.properties);
      setPagination({
        page: data.page,
        pageSize: data.pageSize,
        totalPages: data.totalPages,
        totalCount: data.totalCount,
      });
    } catch (err) {
      setError('Failed to fetch properties. Please try again.');
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchProperties(newFilters, 1);
  };

  const handlePageChange = (event, newPage) => {
    fetchProperties(filters, newPage);
  };

  const handleFavoriteChange = (propertyId, isFavorite) => {
    setProperties(prevProperties =>
      prevProperties.map(property =>
        property.id === propertyId
          ? { ...property, isFavorite }
          : property
      )
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Find Your Dream Property
      </Typography>
      
      <PropertyFilters onFilterChange={handleFilterChange} loading={loading} />

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" color="text.secondary">
              {pagination.totalCount} properties found
            </Typography>
          </Box>

          {properties.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h6" color="text.secondary">
                No properties found matching your criteria.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Try adjusting your search filters.
              </Typography>
            </Box>
          ) : (
            <>
              <Grid container spacing={3}>
                {properties.map((property) => (
                  <Grid item xs={12} sm={6} md={4} key={property.id}>
                    <PropertyCard 
                      property={property} 
                      onFavoriteChange={handleFavoriteChange}
                    />
                  </Grid>
                ))}
              </Grid>

              {pagination.totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Pagination
                    count={pagination.totalPages}
                    page={pagination.page}
                    onChange={handlePageChange}
                    color="primary"
                    size="large"
                  />
                </Box>
              )}
            </>
          )}
        </>
      )}
    </Container>
  );
};

export default Properties;

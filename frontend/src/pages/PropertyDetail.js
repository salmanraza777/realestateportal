import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Chip,
  IconButton,
  Button,
  Card,
  CardMedia,
  Snackbar,
} from '@mui/material';
import {
  Favorite,
  FavoriteBorder,
  Bed,
  Bathtub,
  DirectionsCar,
  LocationOn,
  ArrowBack,
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { propertiesAPI, favoritesAPI } from '../services/api';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await propertiesAPI.getProperty(id);
      setProperty(response.data);
    } catch (err) {
      setError('Failed to fetch property details. Please try again.');
      console.error('Error fetching property:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteClick = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setFavoriteLoading(true);
    try {
      const response = await favoritesAPI.toggleFavorite(property.id);
      const newFavoriteStatus = response.data.isFavorite;
      
      setProperty(prev => ({ ...prev, isFavorite: newFavoriteStatus }));
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success'
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to update favorites',
        severity: 'error'
      });
    } finally {
      setFavoriteLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  if (!property) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="info">Property not found.</Alert>
      </Container>
    );
  }

  return (
    <>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(-1)}
          sx={{ mb: 3 }}
        >
          Back to Properties
        </Button>

        <Grid container spacing={4}>
          {/* Images */}
          <Grid item xs={12} md={8}>
            <Box sx={{ mb: 3 }}>
              {property.imageUrls && property.imageUrls.length > 0 ? (
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Card>
                      <CardMedia
                        component="img"
                        height="400"
                        image={property.imageUrls[0]}
                        alt={property.title}
                        sx={{ objectFit: 'cover' }}
                      />
                    </Card>
                  </Grid>
                  {property.imageUrls.slice(1).map((imageUrl, index) => (
                    <Grid item xs={6} key={index}>
                      <Card>
                        <CardMedia
                          component="img"
                          height="200"
                          image={imageUrl}
                          alt={`${property.title} ${index + 2}`}
                          sx={{ objectFit: 'cover' }}
                        />
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Card>
                  <CardMedia
                    component="img"
                    height="400"
                    image="https://via.placeholder.com/800x400?text=No+Image"
                    alt="No image available"
                  />
                </Card>
              )}
            </Box>
          </Grid>

          {/* Property Details */}
          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'sticky', top: 20 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Chip
                  label={property.listingType === 0 ? 'For Sale' : 'For Rent'}
                  color={property.listingType === 0 ? 'primary' : 'secondary'}
                  sx={{ fontWeight: 'bold' }}
                />
                
                {isAuthenticated && (
                  <IconButton
                    onClick={handleFavoriteClick}
                    disabled={favoriteLoading}
                    sx={{
                      backgroundColor: 'rgba(0, 0, 0, 0.04)',
                      '&:hover': {
                        backgroundColor: 'rgba(0, 0, 0, 0.08)',
                      }
                    }}
                  >
                    {property.isFavorite ? (
                      <Favorite sx={{ color: 'red' }} />
                    ) : (
                      <FavoriteBorder />
                    )}
                  </IconButton>
                )}
              </Box>

              <Typography variant="h4" component="h1" gutterBottom>
                {property.title}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <LocationOn sx={{ fontSize: 20, color: 'text.secondary', mr: 1 }} />
                <Typography variant="body1" color="text.secondary">
                  {property.address}, {property.suburb}, {property.city}
                </Typography>
              </Box>

              <Typography variant="h3" color="primary" sx={{ fontWeight: 'bold', mb: 3 }}>
                {formatPrice(property.price)}
                {property.listingType === 1 && (
                  <Typography component="span" variant="h6" color="text.secondary">
                    /month
                  </Typography>
                )}
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center', p: 2, backgroundColor: 'grey.50', borderRadius: 1 }}>
                    <Bed sx={{ fontSize: 24, mb: 1 }} />
                    <Typography variant="h6">{property.bedrooms}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Bedrooms
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center', p: 2, backgroundColor: 'grey.50', borderRadius: 1 }}>
                    <Bathtub sx={{ fontSize: 24, mb: 1 }} />
                    <Typography variant="h6">{property.bathrooms}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Bathrooms
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center', p: 2, backgroundColor: 'grey.50', borderRadius: 1 }}>
                    <DirectionsCar sx={{ fontSize: 24, mb: 1 }} />
                    <Typography variant="h6">{property.carSpots}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Car Spots
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

              <Typography variant="h6" gutterBottom>
                Description
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                {property.description}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Listed on {new Date(property.createdAt).toLocaleDateString()}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default PropertyDetail;

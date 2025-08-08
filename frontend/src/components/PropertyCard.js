import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  IconButton,
  Button,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Favorite,
  FavoriteBorder,
  Bed,
  Bathtub,
  DirectionsCar,
  LocationOn,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { favoritesAPI } from '../services/api';

const PropertyCard = ({ property, onFavoriteChange }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [isFavorite, setIsFavorite] = useState(property.isFavorite);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleFavoriteClick = async (e) => {
    e.stopPropagation();
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const response = await favoritesAPI.toggleFavorite(property.id);
      const newFavoriteStatus = response.data.isFavorite;
      
      setIsFavorite(newFavoriteStatus);
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success'
      });
      
      if (onFavoriteChange) {
        onFavoriteChange(property.id, newFavoriteStatus);
      }
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to update favorites',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCardClick = () => {
    navigate(`/property/${property.id}`);
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <>
      <Card 
        className="property-card"
        sx={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column',
          cursor: 'pointer',
          position: 'relative'
        }}
        onClick={handleCardClick}
      >
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="200"
            image={property.imageUrls?.[0] || 'https://via.placeholder.com/400x200?text=No+Image'}
            alt={property.title}
            className="property-image"
          />
          
          <Chip
            label={property.listingType === 0 ? 'For Sale' : 'For Rent'}
            color={property.listingType === 0 ? 'primary' : 'secondary'}
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              fontWeight: 'bold'
            }}
          />
          
          {isAuthenticated && (
            <IconButton
              onClick={handleFavoriteClick}
              disabled={loading}
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                }
              }}
            >
              {isFavorite ? (
                <Favorite sx={{ color: 'red' }} />
              ) : (
                <FavoriteBorder />
              )}
            </IconButton>
          )}
        </Box>

        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography variant="h6" component="h2" gutterBottom>
            {property.title}
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <LocationOn sx={{ fontSize: 16, color: 'text.secondary', mr: 0.5 }} />
            <Typography variant="body2" color="text.secondary">
              {property.address}, {property.suburb}
            </Typography>
          </Box>

          <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold', mb: 2 }}>
            {formatPrice(property.price)}
            {property.listingType === 1 && (
              <Typography component="span" variant="body2" color="text.secondary">
                /month
              </Typography>
            )}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Bed sx={{ fontSize: 16, mr: 0.5 }} />
              <Typography variant="body2">{property.bedrooms}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Bathtub sx={{ fontSize: 16, mr: 0.5 }} />
              <Typography variant="body2">{property.bathrooms}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <DirectionsCar sx={{ fontSize: 16, mr: 0.5 }} />
              <Typography variant="body2">{property.carSpots}</Typography>
            </Box>
          </Box>

          <Typography 
            variant="body2" 
            color="text.secondary" 
            sx={{ 
              flexGrow: 1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {property.description}
          </Typography>

          <Button
            variant="outlined"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleCardClick}
          >
            View Details
          </Button>
        </CardContent>
      </Card>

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

export default PropertyCard;

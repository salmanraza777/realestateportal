import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Favorite as FavoriteIcon } from '@mui/icons-material';
import PropertyCard from '../components/PropertyCard';
import { favoritesAPI } from '../services/api';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await favoritesAPI.getFavorites();
      setFavorites(response.data);
    } catch (err) {
      setError('Failed to fetch favorite properties. Please try again.');
      console.error('Error fetching favorites:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteChange = (propertyId, isFavorite) => {
    if (!isFavorite) {
      // Remove from favorites list
      setFavorites(prevFavorites =>
        prevFavorites.filter(property => property.id !== propertyId)
      );
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <FavoriteIcon sx={{ fontSize: 32, color: 'red', mr: 2 }} />
        <Typography variant="h4" component="h1">
          My Favorite Properties
        </Typography>
      </Box>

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
          {favorites.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <FavoriteIcon sx={{ fontSize: 64, color: 'grey.300', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No favorite properties yet
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Start browsing properties and save your favorites to see them here.
              </Typography>
            </Box>
          ) : (
            <>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
                {favorites.length} favorite {favorites.length === 1 ? 'property' : 'properties'}
              </Typography>

              <Grid container spacing={3}>
                {favorites.map((property) => (
                  <Grid item xs={12} sm={6} md={4} key={property.id}>
                    <PropertyCard 
                      property={property} 
                      onFavoriteChange={handleFavoriteChange}
                    />
                  </Grid>
                ))}
              </Grid>
            </>
          )}
        </>
      )}
    </Container>
  );
};

export default Favorites;

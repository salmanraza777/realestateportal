import React, { useState } from 'react';
import {
  Paper,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Box,
  Typography,
  Slider,
} from '@mui/material';
import { Search, Clear } from '@mui/icons-material';

const PropertyFilters = ({ onFilterChange, loading }) => {
  const [filters, setFilters] = useState({
    searchTerm: '',
    listingType: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    suburb: '',
    city: '',
  });

  const [priceRange, setPriceRange] = useState([0, 2000000]);

  const handleInputChange = (field, value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
  };

  const handlePriceRangeChange = (event, newValue) => {
    setPriceRange(newValue);
    setFilters({
      ...filters,
      minPrice: newValue[0],
      maxPrice: newValue[1],
    });
  };

  const handleSearch = () => {
    const searchFilters = {
      ...filters,
      minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
      maxPrice: priceRange[1] < 2000000 ? priceRange[1] : undefined,
      listingType: filters.listingType !== '' ? parseInt(filters.listingType) : undefined,
      bedrooms: filters.bedrooms !== '' ? parseInt(filters.bedrooms) : undefined,
      bathrooms: filters.bathrooms !== '' ? parseInt(filters.bathrooms) : undefined,
    };

    // Remove empty values
    Object.keys(searchFilters).forEach(key => {
      if (searchFilters[key] === '' || searchFilters[key] === undefined) {
        delete searchFilters[key];
      }
    });

    onFilterChange(searchFilters);
  };

  const handleClear = () => {
    const clearedFilters = {
      searchTerm: '',
      listingType: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: '',
      suburb: '',
      city: '',
    };
    setFilters(clearedFilters);
    setPriceRange([0, 2000000]);
    onFilterChange({});
  };

  const formatPrice = (value) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Search Properties
      </Typography>
      
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Search"
            placeholder="Search by title, address, or description"
            value={filters.searchTerm}
            onChange={(e) => handleInputChange('searchTerm', e.target.value)}
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Listing Type</InputLabel>
            <Select
              value={filters.listingType}
              label="Listing Type"
              onChange={(e) => handleInputChange('listingType', e.target.value)}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="0">For Sale</MenuItem>
              <MenuItem value="1">For Rent</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Suburb"
            value={filters.suburb}
            onChange={(e) => handleInputChange('suburb', e.target.value)}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="City"
            value={filters.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Bedrooms</InputLabel>
            <Select
              value={filters.bedrooms}
              label="Bedrooms"
              onChange={(e) => handleInputChange('bedrooms', e.target.value)}
            >
              <MenuItem value="">Any</MenuItem>
              <MenuItem value="1">1+</MenuItem>
              <MenuItem value="2">2+</MenuItem>
              <MenuItem value="3">3+</MenuItem>
              <MenuItem value="4">4+</MenuItem>
              <MenuItem value="5">5+</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Bathrooms</InputLabel>
            <Select
              value={filters.bathrooms}
              label="Bathrooms"
              onChange={(e) => handleInputChange('bathrooms', e.target.value)}
            >
              <MenuItem value="">Any</MenuItem>
              <MenuItem value="1">1+</MenuItem>
              <MenuItem value="2">2+</MenuItem>
              <MenuItem value="3">3+</MenuItem>
              <MenuItem value="4">4+</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography gutterBottom>
            Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
          </Typography>
          <Slider
            value={priceRange}
            onChange={handlePriceRangeChange}
            valueLabelDisplay="auto"
            valueLabelFormat={formatPrice}
            min={0}
            max={2000000}
            step={50000}
          />
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              startIcon={<Clear />}
              onClick={handleClear}
            >
              Clear Filters
            </Button>
            <Button
              variant="contained"
              startIcon={<Search />}
              onClick={handleSearch}
              disabled={loading}
            >
              Search Properties
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default PropertyFilters;

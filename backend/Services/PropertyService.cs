using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using RealEstatePortal.Data;
using RealEstatePortal.DTOs;
using RealEstatePortal.Models;

namespace RealEstatePortal.Services
{
    public class PropertyService : IPropertyService
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;
        
        public PropertyService(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        
        public async Task<PropertyListResponseDto> GetPropertiesAsync(PropertySearchDto searchDto, int? userId = null)
        {
            var query = _context.Properties.AsQueryable();
            
            // Apply filters
            if (searchDto.MinPrice.HasValue)
                query = query.Where(p => p.Price >= searchDto.MinPrice.Value);
                
            if (searchDto.MaxPrice.HasValue)
                query = query.Where(p => p.Price <= searchDto.MaxPrice.Value);
                
            if (searchDto.Bedrooms.HasValue)
                query = query.Where(p => p.Bedrooms >= searchDto.Bedrooms.Value);
                
            if (searchDto.Bathrooms.HasValue)
                query = query.Where(p => p.Bathrooms >= searchDto.Bathrooms.Value);
                
            if (!string.IsNullOrEmpty(searchDto.Suburb))
                query = query.Where(p => p.Suburb.Contains(searchDto.Suburb));
                
            if (!string.IsNullOrEmpty(searchDto.City))
                query = query.Where(p => p.City.Contains(searchDto.City));
                
            if (searchDto.ListingType.HasValue)
                query = query.Where(p => p.ListingType == searchDto.ListingType.Value);
                
            if (!string.IsNullOrEmpty(searchDto.SearchTerm))
            {
                query = query.Where(p => p.Title.Contains(searchDto.SearchTerm) ||
                                        p.Address.Contains(searchDto.SearchTerm) ||
                                        p.Description.Contains(searchDto.SearchTerm));
            }
            
            var totalCount = await query.CountAsync();
            var totalPages = (int)Math.Ceiling((double)totalCount / searchDto.PageSize);
            
            var properties = await query
                .OrderByDescending(p => p.CreatedAt)
                .Skip((searchDto.Page - 1) * searchDto.PageSize)
                .Take(searchDto.PageSize)
                .ToListAsync();
            
            var propertyDtos = new List<PropertyDto>();
            
            foreach (var property in properties)
            {
                var dto = _mapper.Map<PropertyDto>(property);
                
                // Parse image URLs
                if (!string.IsNullOrEmpty(property.ImageUrls))
                {
                    try
                    {
                        dto.ImageUrls = JsonConvert.DeserializeObject<List<string>>(property.ImageUrls) ?? new List<string>();
                    }
                    catch
                    {
                        dto.ImageUrls = new List<string>();
                    }
                }
                
                // Check if property is favorited by user
                if (userId.HasValue)
                {
                    dto.IsFavorite = await _context.Favorites
                        .AnyAsync(f => f.UserId == userId.Value && f.PropertyId == property.Id);
                }
                
                propertyDtos.Add(dto);
            }
            
            return new PropertyListResponseDto
            {
                Properties = propertyDtos,
                TotalCount = totalCount,
                Page = searchDto.Page,
                PageSize = searchDto.PageSize,
                TotalPages = totalPages
            };
        }
        
        public async Task<PropertyDto?> GetPropertyByIdAsync(int id, int? userId = null)
        {
            var property = await _context.Properties.FirstOrDefaultAsync(p => p.Id == id);
            
            if (property == null)
                return null;
                
            var dto = _mapper.Map<PropertyDto>(property);
            
            // Parse image URLs
            if (!string.IsNullOrEmpty(property.ImageUrls))
            {
                try
                {
                    dto.ImageUrls = JsonConvert.DeserializeObject<List<string>>(property.ImageUrls) ?? new List<string>();
                }
                catch
                {
                    dto.ImageUrls = new List<string>();
                }
            }
            
            // Check if property is favorited by user
            if (userId.HasValue)
            {
                dto.IsFavorite = await _context.Favorites
                    .AnyAsync(f => f.UserId == userId.Value && f.PropertyId == id);
            }
            
            return dto;
        }
        
        public async Task<bool> AddToFavoritesAsync(int userId, int propertyId)
        {
            // Check if property exists
            if (!await _context.Properties.AnyAsync(p => p.Id == propertyId))
                return false;
                
            // Check if already favorited
            if (await _context.Favorites.AnyAsync(f => f.UserId == userId && f.PropertyId == propertyId))
                return true;
                
            var favorite = new Favorite
            {
                UserId = userId,
                PropertyId = propertyId
            };
            
            _context.Favorites.Add(favorite);
            await _context.SaveChangesAsync();
            
            return true;
        }
        
        public async Task<bool> RemoveFromFavoritesAsync(int userId, int propertyId)
        {
            var favorite = await _context.Favorites
                .FirstOrDefaultAsync(f => f.UserId == userId && f.PropertyId == propertyId);
                
            if (favorite == null)
                return false;
                
            _context.Favorites.Remove(favorite);
            await _context.SaveChangesAsync();
            
            return true;
        }
        
        public async Task<List<PropertyDto>> GetUserFavoritesAsync(int userId)
        {
            var favorites = await _context.Favorites
                .Include(f => f.Property)
                .Where(f => f.UserId == userId)
                .OrderByDescending(f => f.CreatedAt)
                .ToListAsync();
                
            var propertyDtos = new List<PropertyDto>();
            
            foreach (var favorite in favorites)
            {
                var dto = _mapper.Map<PropertyDto>(favorite.Property);
                dto.IsFavorite = true;
                
                // Parse image URLs
                if (!string.IsNullOrEmpty(favorite.Property.ImageUrls))
                {
                    try
                    {
                        dto.ImageUrls = JsonConvert.DeserializeObject<List<string>>(favorite.Property.ImageUrls) ?? new List<string>();
                    }
                    catch
                    {
                        dto.ImageUrls = new List<string>();
                    }
                }
                
                propertyDtos.Add(dto);
            }
            
            return propertyDtos;
        }
    }
}

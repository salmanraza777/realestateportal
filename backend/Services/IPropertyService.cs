using RealEstatePortal.DTOs;

namespace RealEstatePortal.Services
{
    public interface IPropertyService
    {
        Task<PropertyListResponseDto> GetPropertiesAsync(PropertySearchDto searchDto, int? userId = null);
        Task<PropertyDto?> GetPropertyByIdAsync(int id, int? userId = null);
        Task<bool> AddToFavoritesAsync(int userId, int propertyId);
        Task<bool> RemoveFromFavoritesAsync(int userId, int propertyId);
        Task<List<PropertyDto>> GetUserFavoritesAsync(int userId);
    }
}

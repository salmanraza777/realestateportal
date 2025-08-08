using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using RealEstatePortal.DTOs;
using RealEstatePortal.Services;

namespace RealEstatePortal.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class FavoritesController : ControllerBase
    {
        private readonly IPropertyService _propertyService;
        
        public FavoritesController(IPropertyService propertyService)
        {
            _propertyService = propertyService;
        }
        
        private int GetUserId()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(userIdClaim, out var userId))
            {
                throw new UnauthorizedAccessException("Invalid user token");
            }
            return userId;
        }
        
        [HttpPost("{propertyId}")]
        public async Task<ActionResult> ToggleFavorite(int propertyId)
        {
            try
            {
                var userId = GetUserId();
                
                // Check if already favorited
                var favorites = await _propertyService.GetUserFavoritesAsync(userId);
                var isFavorited = favorites.Any(f => f.Id == propertyId);
                
                bool result;
                if (isFavorited)
                {
                    result = await _propertyService.RemoveFromFavoritesAsync(userId, propertyId);
                    return Ok(new { message = "Property removed from favorites", isFavorite = false });
                }
                else
                {
                    result = await _propertyService.AddToFavoritesAsync(userId, propertyId);
                    if (!result)
                        return NotFound(new { message = "Property not found" });
                    return Ok(new { message = "Property added to favorites", isFavorite = true });
                }
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while updating favorites" });
            }
        }
        
        [HttpGet]
        public async Task<ActionResult<List<PropertyDto>>> GetFavorites()
        {
            try
            {
                var userId = GetUserId();
                var favorites = await _propertyService.GetUserFavoritesAsync(userId);
                return Ok(favorites);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while fetching favorites" });
            }
        }
    }
}

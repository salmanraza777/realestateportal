using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using RealEstatePortal.DTOs;
using RealEstatePortal.Services;

namespace RealEstatePortal.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PropertiesController : ControllerBase
    {
        private readonly IPropertyService _propertyService;
        
        public PropertiesController(IPropertyService propertyService)
        {
            _propertyService = propertyService;
        }
        
        [HttpGet]
        public async Task<ActionResult<PropertyListResponseDto>> GetProperties([FromQuery] PropertySearchDto searchDto)
        {
            try
            {
                int? userId = null;
                if (User.Identity?.IsAuthenticated == true)
                {
                    var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                    if (int.TryParse(userIdClaim, out var parsedUserId))
                    {
                        userId = parsedUserId;
                    }
                }
                
                var result = await _propertyService.GetPropertiesAsync(searchDto, userId);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while fetching properties" });
            }
        }
        
        [HttpGet("{id}")]
        public async Task<ActionResult<PropertyDto>> GetProperty(int id)
        {
            try
            {
                int? userId = null;
                if (User.Identity?.IsAuthenticated == true)
                {
                    var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                    if (int.TryParse(userIdClaim, out var parsedUserId))
                    {
                        userId = parsedUserId;
                    }
                }
                
                var property = await _propertyService.GetPropertyByIdAsync(id, userId);
                
                if (property == null)
                    return NotFound(new { message = "Property not found" });
                    
                return Ok(property);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while fetching the property" });
            }
        }
    }
}

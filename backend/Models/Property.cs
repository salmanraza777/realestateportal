using System.ComponentModel.DataAnnotations;

namespace RealEstatePortal.Models
{
    public class Property
    {
        public int Id { get; set; }
        
        [Required]
        public string Title { get; set; } = string.Empty;
        
        [Required]
        public string Address { get; set; } = string.Empty;
        
        public string City { get; set; } = string.Empty;
        
        public string Suburb { get; set; } = string.Empty;
        
        [Required]
        public decimal Price { get; set; }
        
        [Required]
        public ListingType ListingType { get; set; }
        
        public int Bedrooms { get; set; }
        
        public int Bathrooms { get; set; }
        
        public int CarSpots { get; set; }
        
        public string Description { get; set; } = string.Empty;
        
        public string ImageUrls { get; set; } = string.Empty; // JSON string of image URLs
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        
        // Navigation properties
        public virtual ICollection<Favorite> Favorites { get; set; } = new List<Favorite>();
    }
    
    public enum ListingType
    {
        Sale = 0,
        Rent = 1
    }
}

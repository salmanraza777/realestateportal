using AutoMapper;
using RealEstatePortal.DTOs;
using RealEstatePortal.Models;

namespace RealEstatePortal.Mapping
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<User, UserDto>();
            CreateMap<Property, PropertyDto>()
                .ForMember(dest => dest.ImageUrls, opt => opt.Ignore())
                .ForMember(dest => dest.IsFavorite, opt => opt.Ignore());
        }
    }
}

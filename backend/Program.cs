using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using RealEstatePortal.Data;
using RealEstatePortal.Services;
using RealEstatePortal.Mapping;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Database
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseMySql(builder.Configuration.GetConnectionString("DefaultConnection"),
        ServerVersion.AutoDetect(builder.Configuration.GetConnectionString("DefaultConnection"))));

// AutoMapper
builder.Services.AddAutoMapper(typeof(MappingProfile));

// Services
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IPropertyService, PropertyService>();

// JWT Authentication
var jwtSettings = builder.Configuration.GetSection("JwtSettings");
var secretKey = jwtSettings["SecretKey"];

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtSettings["Issuer"],
        ValidAudience = jwtSettings["Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey!))
    };
});

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// app.UseHttpsRedirection(); // Disabled for development

app.UseCors("AllowReactApp");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Seed data
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    await SeedData(context);
}

app.Run();

static async Task SeedData(ApplicationDbContext context)
{
    try
    {
        await context.Database.EnsureCreatedAsync();
        
        if (!context.Properties.Any())
        {
            var properties = new[]
            {
                new RealEstatePortal.Models.Property
                {
                    Title = "Modern 3BR Apartment in CBD",
                    Address = "123 Collins Street",
                    City = "Melbourne",
                    Suburb = "Melbourne",
                    Price = 650000,
                    ListingType = RealEstatePortal.Models.ListingType.Sale,
                    Bedrooms = 3,
                    Bathrooms = 2,
                    CarSpots = 1,
                    Description = "Stunning modern apartment with city views, premium finishes, and excellent location.",
                    ImageUrls = "[\"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800\",\"https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800\"]"
                },
                new RealEstatePortal.Models.Property
                {
                    Title = "Family Home with Garden",
                    Address = "456 Elm Street",
                    City = "Melbourne",
                    Suburb = "Richmond",
                    Price = 2500,
                    ListingType = RealEstatePortal.Models.ListingType.Rent,
                    Bedrooms = 4,
                    Bathrooms = 2,
                    CarSpots = 2,
                    Description = "Spacious family home with beautiful garden, perfect for families with children.",
                    ImageUrls = "[\"https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800\",\"https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800\"]"
                },
                new RealEstatePortal.Models.Property
                {
                    Title = "Luxury Penthouse",
                    Address = "789 Sky Tower",
                    City = "Melbourne",
                    Suburb = "Southbank",
                    Price = 1200000,
                    ListingType = RealEstatePortal.Models.ListingType.Sale,
                    Bedrooms = 2,
                    Bathrooms = 2,
                    CarSpots = 2,
                    Description = "Exclusive penthouse with panoramic city views and premium amenities.",
                    ImageUrls = "[\"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800\",\"https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800\"]"
                },
                new RealEstatePortal.Models.Property
                {
                    Title = "Cozy Studio Apartment",
                    Address = "321 Queen Street",
                    City = "Melbourne",
                    Suburb = "Melbourne",
                    Price = 1800,
                    ListingType = RealEstatePortal.Models.ListingType.Rent,
                    Bedrooms = 1,
                    Bathrooms = 1,
                    CarSpots = 0,
                    Description = "Perfect studio for young professionals, close to public transport and amenities.",
                    ImageUrls = "[\"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800\"]"
                },
                new RealEstatePortal.Models.Property
                {
                    Title = "Victorian Terrace House",
                    Address = "654 Heritage Lane",
                    City = "Melbourne",
                    Suburb = "Fitzroy",
                    Price = 850000,
                    ListingType = RealEstatePortal.Models.ListingType.Sale,
                    Bedrooms = 3,
                    Bathrooms = 1,
                    CarSpots = 1,
                    Description = "Beautifully restored Victorian terrace with period features and modern updates.",
                    ImageUrls = "[\"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800\",\"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800\"]"
                }
            };
            
            context.Properties.AddRange(properties);
            await context.SaveChangesAsync();
        }
    }
    catch (Exception ex)
    {
        Console.WriteLine($"Error seeding data: {ex.Message}");
    }
}

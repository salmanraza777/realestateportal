# Real Estate Search Portal

A full-stack real estate portal built with .NET Core Web API backend and React frontend. Users can search properties, view details, and save favorites.

## 🚀 Features

### Public Access
- Browse and search property listings
- Filter properties by price, bedrooms, bathrooms, location, and listing type
- View detailed property information with image galleries
- Responsive design for all devices

### Authenticated Users (Buyers)
- User registration and login with JWT authentication
- Save/unsave properties to favorites
- View personal favorites list
- Protected routes for authenticated features

## 🛠 Tech Stack

### Backend (.NET Core 6)
- **Framework**: ASP.NET Core Web API
- **Database**: Entity Framework Core with SQL Server
- **Authentication**: JWT Bearer tokens
- **Architecture**: Clean layered architecture (Controllers → Services → Repositories)
- **Mapping**: AutoMapper for DTOs
- **Security**: BCrypt for password hashing

### Frontend (React)
- **Framework**: React 18 with functional components and hooks
- **Routing**: React Router v6
- **UI Library**: Material-UI (MUI) v5
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Styling**: Material-UI components with custom CSS

## 📋 Prerequisites

- [.NET 6 SDK](https://dotnet.microsoft.com/download/dotnet/6.0)
- [Node.js](https://nodejs.org/) (v16 or higher)
- [SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads) or SQL Server LocalDB

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd real-estate-search-portal
```

### 2. Backend Setup

#### Navigate to backend directory
```bash
cd backend
```

#### Restore NuGet packages
```bash
dotnet restore
```

#### Update database connection string
Edit `appsettings.json` and update the connection string if needed:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=RealEstatePortalDb;Trusted_Connection=true;MultipleActiveResultSets=true"
  }
}
```

#### Run the application
```bash
dotnet run
```

The API will be available at `https://localhost:7000` and `http://localhost:5000`

### 3. Frontend Setup

#### Navigate to frontend directory (in a new terminal)
```bash
cd frontend
```

#### Install dependencies
```bash
npm install
```

#### Start the development server
```bash
npm start
```

The React app will be available at `http://localhost:3000`

## 🗄 Database

The application uses Entity Framework Code First approach. The database will be automatically created when you first run the backend application.

### Seed Data
The application includes seed data with sample properties that will be automatically inserted on first run.

### Database Schema
- **Users**: User accounts with authentication
- **Properties**: Property listings with details and images
- **Favorites**: Many-to-many relationship between users and properties

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- Tokens are stored in localStorage
- Automatic token validation on API requests
- Protected routes redirect to login when unauthenticated
- Token expiration handling with automatic logout

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Properties
- `GET /api/properties` - Get properties with filtering and pagination
- `GET /api/properties/{id}` - Get property details

### Favorites (Protected)
- `GET /api/favorites` - Get user's favorite properties
- `POST /api/favorites/{propertyId}` - Toggle property favorite status

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Material Design**: Modern UI with Material-UI components
- **Search & Filters**: Advanced property search with multiple filters
- **Image Galleries**: Property image carousels
- **Favorites System**: Heart icons to save/unsave properties
- **Pagination**: Efficient browsing of large property lists
- **Loading States**: Smooth user experience with loading indicators

## 🧪 Testing

### Backend Testing
```bash
cd backend
dotnet test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
1. Publish the application:
```bash
dotnet publish -c Release
```

2. Deploy to your hosting provider (Azure, AWS, etc.)
3. Update connection strings for production database

### Frontend Deployment
1. Build the production version:
```bash
npm run build
```

2. Deploy the `build` folder to your hosting provider (Netlify, Vercel, etc.)
3. Update API base URL for production

## 🔧 Configuration

### Backend Configuration (appsettings.json)
- Database connection string
- JWT settings (secret key, issuer, audience, expiration)
- CORS settings for frontend URL

### Frontend Configuration
- API base URL in `src/services/api.js`
- Proxy settings in `package.json` for development

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support or questions, please create an issue in the repository.

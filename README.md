# PathSeeker - Career Guidance Platform

A comprehensive career guidance platform built with the MERN stack, designed to help users discover their ideal career path through assessments, exploration, and learning resources.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB 7.0+ (or Docker)
- Git

### Option 1: Local Development (Recommended)

1. **Clone and setup the project:**
   ```bash
   git clone <repository-url>
   cd pathseeker
   npm run install-all
   ```

2. **Set up environment variables:**
   ```bash
   # Backend
   cp backend/env.example backend/.env
   # Edit backend/.env with your configuration
   
   # Frontend
   cp frontend/env.example frontend/.env
   # Edit frontend/.env with your configuration
   ```

3. **Start MongoDB:**
   ```bash
   # Using Docker (recommended)
   docker run -d -p 27017:27017 --name mongodb mongo:7.0
   
   # Or install MongoDB locally
   ```

4. **Start development servers:**
   ```bash
   npm run dev
   ```

5. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Health: http://localhost:5000/api/health

### Option 2: Docker Development

1. **Start all services with Docker:**
   ```bash
   npm run docker:build
   npm run docker:up
   ```

2. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
pathseeker/
├── backend/                 # Express.js API
│   ├── src/
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Auth, validation, security
│   │   └── utils/          # Utilities and services
│   ├── Dockerfile
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── pages/          # Route-based pages
│   │   ├── components/     # Reusable UI components
│   │   └── styles/         # CSS and styling
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml      # Multi-container setup
└── README.md
```

## 🛠 Available Scripts

### Root Level
- `npm run install-all` - Install dependencies for both frontend and backend
- `npm run dev` - Start both frontend and backend in development mode
- `npm run docker:build` - Build Docker images
- `npm run docker:up` - Start all services with Docker
- `npm run docker:down` - Stop all Docker services

### Backend
- `npm run start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests
- `npm run test:coverage` - Run tests with coverage

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run test:coverage` - Run tests with coverage

## 🔧 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pathseeker
JWT_SECRET=your-jwt-secret-key-here
JWT_REFRESH_SECRET=your-refresh-secret-key-here
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token

### Other Endpoints
- `GET /api/health` - Health check
- `GET /api/careers` - List careers (placeholder)
- `GET /api/quizzes` - List quizzes (placeholder)
- `GET /api/users/me` - Get user profile (placeholder)

## 🧪 Testing

```bash
# Run all tests
npm test

# Run backend tests only
cd backend && npm test

# Run frontend tests only
cd frontend && npm test
```

## 🚀 Deployment

### Production Build
```bash
# Build frontend
cd frontend && npm run build

# Start production server
cd backend && npm start
```

### Docker Deployment
```bash
# Build and deploy with Docker Compose
docker-compose -f docker-compose.prod.yml up -d
```

## 🎯 Features

- **Career Assessment**: Multi-step quiz to discover career matches
- **Career Database**: Searchable career profiles with filtering
- **Learning Resources**: Video tutorials and documents
- **User Dashboard**: Track progress and bookmarks
- **Authentication**: JWT-based auth with refresh tokens
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## 🔒 Security

- JWT authentication with refresh tokens
- Password hashing with bcrypt
- Rate limiting on API endpoints
- CORS configuration
- Input validation and sanitization
- Security headers

## 📱 Technologies Used

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Axios for API calls

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing

### DevOps
- Docker & Docker Compose
- Nginx for production serving

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For support and questions, please open an issue in the GitHub repository.

---

**PathSeeker** - Discover Your Perfect Career Path 🚀



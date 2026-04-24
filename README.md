# Task Management System

A scalable REST API with authentication and role-based access control, built with Node.js, Express, MongoDB, and React.

## Features

### Backend

- User registration and login with JWT authentication
- Password hashing with bcrypt
- Role-based access control (user/admin)
- CRUD operations for tasks
- API versioning (v1)
- Input validation and error handling
- Swagger API documentation
- MongoDB database with Mongoose ODM

### Frontend

- React.js application
- User registration and login forms
- Protected dashboard with JWT authentication
- Task CRUD operations
- Responsive UI with CSS

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, Swagger
- **Frontend**: React.js, Axios, React Router
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── taskController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── role.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Task.js
│   │   └── routes/
│   │       ├── auth.js
│   │       └── tasks.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── TaskForm.js
│   │   │   └── TaskList.js
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:

   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/taskmanager
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   ```

4. Start MongoDB service (if running locally)

5. Start the backend server:
   ```bash
   npm run dev
   ```

The backend will be running on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

The frontend will be running on `http://localhost:3000`

## API Documentation

API documentation is available via Swagger UI at `http://localhost:5000/api-docs`

### Authentication Endpoints

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user profile

### Task Endpoints

- `GET /api/v1/tasks` - Get all tasks (users see own, admins see all)
- `GET /api/v1/tasks/:id` - Get single task
- `POST /api/v1/tasks` - Create new task
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

## Security Features

- JWT token-based authentication
- Password hashing with bcrypt (12 salt rounds)
- Input validation and sanitization
- Role-based access control
- CORS enabled
- Error handling middleware

## Scalability Considerations

### Current Architecture

- Modular project structure for easy expansion
- Separation of concerns (routes, controllers, models, middleware)
- API versioning for backward compatibility

### Potential Improvements

- **Microservices**: Split authentication and task management into separate services
- **Caching**: Implement Redis for session storage and API response caching
- **Load Balancing**: Use nginx or AWS ELB for distributing traffic
- **Database**: Implement read replicas and sharding for high availability
- **Monitoring**: Add logging with Winston and monitoring with PM2
- **Containerization**: Docker setup for easy deployment

## Deployment

### Docker (Optional)

Create a `docker-compose.yml` file for containerized deployment:

```yaml
version: "3.8"
services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - MONGO_URI=mongodb://mongo:27017/taskmanager
    depends_on:
      - mongo
  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
```

### Environment Variables for Production

- Use strong, randomly generated JWT secrets
- Configure MongoDB connection strings for production databases
- Set up proper CORS origins
- Enable HTTPS in production

## Testing

### API Testing

Use tools like Postman or the built-in Swagger UI to test API endpoints.

### Frontend Testing

The React app includes basic testing setup with Jest and React Testing Library.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

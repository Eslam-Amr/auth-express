# GP API Project

A Node.js/Express API with Laravel-like structure, featuring authentication, role-based authorization, and SQLite database integration.

## 🚀 Features

- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Authorization**: Role-based access control (user, admin, moderator)
- **Database**: SQLite with Prisma ORM
- **Validation**: Input validation middleware
- **Structure**: Laravel-like MVC architecture
- **API Documentation**: Complete Postman collection

## 📁 Project Structure

```
gp/
├── app/
│   ├── controllers/     # Request handlers
│   │   └── auth.js
│   ├── middleware/      # Authentication & authorization
│   │   ├── auth.js
│   │   └── role.js
│   ├── models/          # Database models
│   │   ├── User.js
│   │   └── BaseModel.js
│   ├── validation/      # Input validation
│   │   ├── auth.js
│   │   └── user.js
│   └── index.js         # Central exports
├── prisma/
│   ├── schema.prisma    # Database schema
│   ├── dev.db          # SQLite database
│   └── seed.js         # Database seeding
├── routes/
│   └── auth.js         # Route definitions
├── index.js            # Main server file
├── postman-collection.json
└── package.json
```

## 🛠️ Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed the database
node prisma/seed.js
```

### 3. Environment Variables
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET="your-super-secret-jwt-key"
```

## 🚀 Running the Project

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📡 API Endpoints

### Health Check
- `GET /` - Server health check

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `POST /api/auth/logout` - Logout user (protected)

### Admin Routes
- `GET /api/admin/users` - Get all users (admin only)

### User Routes
- `GET /api/users/profile` - Get user profile (protected)

## 🧪 Testing with Postman

1. Import the `postman-collection.json` file into Postman
2. The collection includes:
   - **Authentication tests** with automatic token handling
   - **Role-based access tests**
   - **Validation tests**
   - **Error handling tests**

### Test Flow:
1. **Register** a new user or **Login** with existing credentials
2. The token will be automatically saved to collection variables
3. Use protected endpoints with the saved token
4. Test admin routes with admin credentials

### Default Admin Credentials:
- **Email**: `admin@example.com`
- **Password**: `password`

## 🔐 Authentication

### JWT Token Structure
```json
{
  "userId": 1,
  "email": "user@example.com",
  "role": "user"
}
```

### Authorization Headers
```
Authorization: Bearer <your-jwt-token>
```

## 🗄️ Database

### User Model
```prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  password  String
  role      String   @default("user")
  createdAt DateTime @default(now())
}
```

### Available Roles
- `user` - Regular user
- `admin` - Administrator
- `moderator` - Moderator

## 🛡️ Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **Input Validation**: Comprehensive request validation
- **Role-based Access**: Granular permission system
- **CORS**: Cross-origin resource sharing enabled

## 📝 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    // Validation errors (if any)
  ]
}
```

## 🔧 Development

### Adding New Models
1. Create model in `app/models/`
2. Extend `BaseModel` class
3. Add validation in `app/validation/`
4. Create controller in `app/controllers/`

### Adding New Routes
1. Create route file in `routes/`
2. Import and use in `index.js`
3. Add middleware as needed

## 📊 Database Management

### Prisma Studio
```bash
npx prisma studio
```
Access at `http://localhost:5555`

### Database Reset
```bash
npx prisma db push --force-reset
node prisma/seed.js
```

## 🐛 Troubleshooting

### Common Issues

1. **Permission Error on Prisma Generate**
   ```bash
   taskkill /f /im node.exe
   npx prisma generate
   ```

2. **Database Connection Issues**
   - Check `.env` file exists
   - Verify `DATABASE_URL` is correct
   - Ensure database file permissions

3. **Token Issues**
   - Check JWT_SECRET is set
   - Verify token format in Authorization header
   - Check token expiration

## 📄 License

ISC License

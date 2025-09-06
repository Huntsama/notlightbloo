# NotLightBlo Server

## 🔒 Security Setup (IMPORTANT!)

Before running this application:

### 1. Environment Configuration
- Copy `.env.example` to `.env`
- Update all placeholder values with your actual credentials
- **NEVER commit your `.env` file to version control**

### 2. Database Setup
- Create a MySQL database
- Update `DB_*` variables in `.env` with your database credentials
- Create a `users` table with appropriate schema

### 3. Password Hashing
- Use `node.js` to generate bcrypt hashes for passwords
- Replace `'YOUR_PASSWORD_HERE'` with actual passwords
- Store hashed passwords in your database

### 4. JWT Secret
- Generate a strong JWT secret key (64+ characters)
- Update `JWT_SECRET` in your `.env` file

## Installation

```bash
npm install
npm start
```

## API Endpoints

- `POST /token` - OAuth2-style login endpoint
- `POST /api/login` - Alternative login endpoint
- `POST /api/images` - Upload images
- `GET /api/images/:userId` - Get user images
- `PUT /api/images/:id` - Update image
- `DELETE /api/images/:id` - Delete image

## Security Notes

- All sensitive data is stored in environment variables
- Passwords are hashed using bcrypt
- JWT tokens are used for authentication
- CORS is configured for frontend integration
- File uploads are stored in the `uploads/` directory (excluded from git)
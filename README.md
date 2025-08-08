# Store Rating Application

## Setup Instructions

### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with the following:
   ```
   DB_HOST=localhost
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=store_rating_db
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```
4. Set up MySQL database:
   - Create a database named `store_rating_db`
   - Run the SQL script in `sql/init.sql`
5. Start the backend server:
   ```bash
   npm start
   ```

### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Features Implemented
- User authentication (login/signup)
- Role-based access control (Admin, Normal User, Store Owner)
- Admin dashboard with user and store management
- Store listing with search and sort functionality
- Rating system for stores
- Password update functionality
- Input validations as per requirements
- Responsive design using Tailwind CSS
# Quizify - Quiz Management System

A modern web application for creating, taking, and managing quizzes. Built with React for the frontend and Node.js/Express for the backend.

## Features

### For Teachers
- Create custom quizzes with multiple choice questions
- Set time limits for quizzes
- View detailed analytics and results
- Track student performance
- Manage quiz content

### For Students
- Take quizzes online with real-time timer
- View leaderboards and rankings
- Track personal progress
- Responsive design for all devices

## Pages and Navigation

### Public Pages
- **Home** (`/`) - Landing page with app overview and navigation to login/signup
- **Login** (`/login`) - User authentication
- **Signup** (`/signup`) - User registration with role selection

### Teacher Pages
- **Teacher Dashboard** (`/teacher/dashboard`) - Overview of created quizzes
- **Create Quiz** (`/teacher/create`) - Quiz creation interface
- **Leaderboard** (`/leaderboard/:quizId`) - View results for specific quiz

### Student Pages
- **Student Dashboard** (`/student/dashboard`) - Available quizzes to take
- **Attempt Quiz** (`/quiz/:id`) - Quiz taking interface with timer
- **Leaderboard** (`/leaderboard/:quizId`) - View rankings for specific quiz

## Navigation Features

- **Consistent Navigation Bar** - All pages have a navigation header with relevant actions
- **Role-based Navigation** - Different navigation options for teachers and students
- **Breadcrumb Navigation** - Easy navigation between related pages
- **Responsive Design** - Works on desktop, tablet, and mobile devices

## Technical Stack

### Frontend
- React 18 with Vite
- React Router for navigation
- Context API for state management
- Axios for API communication
- CSS3 with modern styling

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- RESTful API design

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd quizify
   ```

2. **Install dependencies**
   ```bash
   # Install frontend dependencies
   cd CLIENT/quiz\ app
   npm install
   
   # Install backend dependencies
   cd ../../SERVER
   npm install
   ```

3. **Set up environment variables**
   Create `.env` files in both client and server directories with necessary configuration.

4. **Start the development servers**
   ```bash
   # Start backend server (from SERVER directory)
   npm run dev
   
   # Start frontend server (from CLIENT/quiz app directory)
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000

## Usage

### For Teachers
1. Sign up with a teacher account
2. Create quizzes with questions and time limits
3. Share quiz links with students
4. Monitor results and analytics

### For Students
1. Sign up with a student account
2. Browse available quizzes
3. Take quizzes within the time limit
4. View your results and rankings

## Project Structure

```
quizify/
├── CLIENT/
│   └── quiz app/
│       ├── src/
│       │   ├── pages/          # All page components
│       │   ├── context/        # React context for auth
│       │   ├── utils/          # Utility functions
│       │   └── App.jsx         # Main app component
│       └── package.json
└── SERVER/
    ├── controllers/            # API controllers
    ├── models/                 # MongoDB models
    ├── routes/                 # API routes
    ├── middlewares/            # Custom middlewares
    └── server.js              # Main server file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

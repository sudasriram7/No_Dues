# DuesClear - Academic Dues Management System

A full-stack MERN application for managing student dues across multiple departments at VNRVJIET.

## 🚀 Tech Stack

- **Frontend:** React 19, TypeScript, Vite, TailwindCSS, Recharts
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT + Google OAuth

## ✨ Features

### For Students
- 📊 Real-time tracking of pending and cleared dues
- 💰 Total pending amount calculation
- 🏢 Department-wise dues visualization
- 📱 Mobile-responsive dashboard

### For Faculty
- 👥 Manage dues across departments
- 🔍 Advanced search and filter functionality
- 📈 Interactive data visualization with charts
- ✅ One-click due clearance
- 🆕 Auto-user creation for unregistered students

## 📁 Project Structure

```
no_dues_2.0/
├── components/           # React components
│   ├── AddDueForm.tsx
│   ├── FacultyDashboard.tsx
│   ├── StudentDashboard.tsx
│   ├── Login.tsx
│   └── Navbar.tsx
├── server/              # Backend server
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── index.js         # Server entry point
│   └── seed.js          # Database seeding
├── services/            # API service layer
├── App.tsx              # Main app component
└── types.ts             # TypeScript definitions
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nodues
```

4. Seed the database (optional):
```bash
node seed.js
```

5. Start the server:
```bash
node index.js
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to project root:
```bash
cd ..
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🔐 Demo Credentials

### Faculty Login
- **Username:** `faculty`
- **Password:** `password123`
- **Department:** Library

### Student Login
- **Username:** `student1`
- **Password:** `password123`
- **Roll Number:** CS2021001

## 📊 Departments Covered

- Library
- Sports
- Hostel
- Academic Cell
- Placement Cell
- Scholarship Section
- Accounts

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/users` - Get all users

### Dues Management
- `GET /api/dues` - Get all dues
- `POST /api/dues` - Add new due
- `PUT /api/dues/:id/clear` - Clear a due

## 🎨 Key Features Implementation

### Role-Based Access Control
- Faculty: Full CRUD operations on dues
- Students: Read-only access to their dues

### Auto-User Creation
- System automatically creates student accounts when dues are added for unregistered students

### Real-Time Updates
- Optimistic UI updates with server-side validation
- Automatic data refresh after operations

### Data Visualization
- Pie charts for pending vs cleared statistics
- Real-time student count metrics
- INR currency formatting

## 🚀 Build for Production

### Frontend
```bash
npm run build
```

### Backend
```bash
# Set NODE_ENV=production in .env
node index.js
```

## 📝 Database Schema

### User Model
```javascript
{
  username: String,
  password: String,
  name: String,
  email: String,
  role: Enum['STUDENT', 'FACULTY'],
  department: String,
  rollNumber: String
}
```

### Due Model
```javascript
{
  studentRollNumber: String,
  studentName: String,
  department: String,
  amount: Number,
  reason: String,
  status: Enum['PENDING', 'CLEARED']
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

**Sriram Suda**
- GitHub: [@sudasriram7](https://github.com/sudasriram7)

## 🙏 Acknowledgments

- VNRVJIET for the project inspiration
- React and Node.js communities for excellent documentation

---

**Note:** This is an academic project. For production use, implement proper password hashing (bcrypt), JWT tokens, and environment-based configurations.

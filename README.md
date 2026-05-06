# 🚐 Kenya Public Transport AI - Revenue Prediction System

An intelligent AI-powered platform that predicts public transport revenue in Kenya using machine learning. This full-stack application combines a FastAPI backend with ML models and a modern React frontend dashboard to help transport operators optimize their operations and forecast revenue accurately.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [ML Model](#ml-model)
- [Usage Guide](#usage-guide)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Revenue Prediction**: AI-powered machine learning model to predict public transport revenue
- **Data Upload**: Upload and process transport datasets for analysis
- **Dashboard**: Real-time analytics and visualization of transport metrics
- **History Tracking**: Monitor historical predictions and revenue data
- **User Authentication**: Secure login system for authorized access
- **RESTful API**: Complete API for programmatic access to all features
- **Responsive UI**: Modern, mobile-friendly interface

## 📁 Project Structure

```
kenyapublictrasportAI/
├── backend/                           # Python FastAPI backend
│   ├── app/
│   │   ├── main.py                   # FastAPI application entry point
│   │   ├── database.py               # Database configuration and models
│   │   ├── models/                   # Pydantic data models
│   │   ├── routes/                   # API endpoints
│   │   ├── schemas/                  # Request/response schemas
│   │   └── ml/
│   │       ├── predict.py            # Prediction logic
│   │       ├── train_model.py        # Model training script
│   │       └── revenue_model.pkl     # Pre-trained ML model
│   ├── dataset/
│   │   └── kenya_public_transport_full_dataset.csv  # Training data
│   ├── venv/                         # Python virtual environment
│   └── requirements.txt              # Python dependencies
│
├── frontend/                          # React + Vite frontend
│   ├── src/
│   │   ├── main.jsx                  # React entry point
│   │   ├── App.jsx                   # Main app component
│   │   ├── App.css                   # Global styles
│   │   ├── index.css                 # Global CSS
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx         # Dashboard page
│   │   │   ├── Login.jsx             # Login page
│   │   │   ├── PredictRevenue.jsx    # Revenue prediction page
│   │   │   ├── History.jsx           # History page
│   │   │   └── UploadDataset.jsx     # Data upload page
│   │   ├── layouts/
│   │   │   └── AdminLayout.jsx       # Main layout component
│   │   ├── services/
│   │   │   └── api.js                # API client
│   │   └── assets/                   # Images and static files
│   ├── public/                        # Static assets
│   ├── index.html                    # HTML entry point
│   ├── vite.config.js                # Vite configuration
│   ├── tailwind.config.js            # Tailwind CSS configuration
│   ├── postcss.config.cjs            # PostCSS configuration
│   ├── eslint.config.js              # ESLint configuration
│   ├── package.json                  # Node dependencies
│   └── node_modules/                 # Frontend dependencies
│
├── .gitignore                         # Git ignore rules
├── package.json                       # Root package configuration
└── README.md                          # This file
```

## 🛠 Tech Stack

### Backend
- **Python 3.12**: Programming language
- **FastAPI**: Modern web framework for building APIs
- **SQLAlchemy**: SQL toolkit and ORM
- **Scikit-learn**: Machine learning library
- **Pandas**: Data manipulation and analysis
- **NumPy**: Numerical computing
- **Uvicorn**: ASGI web server
- **Pydantic**: Data validation using Python type hints
- **Joblib**: Serialization of Python objects

### Frontend
- **React 18**: UI library
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client
- **React Router**: Client-side routing

### Database
- **SQLite/PostgreSQL**: Data persistence (configure as needed)

### ML
- **Scikit-learn**: Machine learning algorithms
- **Joblib**: Model persistence

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.12 or higher**: [Download](https://www.python.org/downloads/)
- **Node.js 16 or higher**: [Download](https://nodejs.org/)
- **npm or yarn**: Package manager (comes with Node.js)
- **Git**: Version control [Download](https://git-scm.com/)

### System Requirements
- RAM: Minimum 4GB (8GB recommended)
- Disk Space: Minimum 2GB available
- OS: Windows, macOS, or Linux

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/marylyne-mutindi/Transit-AI.git
cd kenyapublictrasportAI
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# If requirements.txt doesn't exist, install key packages:
pip install fastapi uvicorn sqlalchemy pydantic scikit-learn pandas numpy joblib
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install
# or
yarn install
```

## ⚙️ Configuration

### Backend Configuration

1. **Environment Variables**
   
   Create a `.env` file in the `backend/` directory:
   
   ```env
   # Database Configuration
   DATABASE_URL=sqlite:///./test.db
   # For PostgreSQL:
   # DATABASE_URL=postgresql://user:password@localhost/dbname
   
   # API Configuration
   API_PORT=8000
   API_HOST=0.0.0.0
   
   # CORS Configuration
   CORS_ORIGINS=["http://localhost:5173", "http://localhost:3000"]
   
   # JWT Configuration (if using authentication)
   SECRET_KEY=your-secret-key-here
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   ```

2. **Database Setup**
   
   The database will be automatically initialized when the backend starts. Adjust `DATABASE_URL` in `.env` as needed.

### Frontend Configuration

1. **API Base URL**
   
   Create a `.env` file in the `frontend/` directory:
   
   ```env
   VITE_API_BASE_URL=http://localhost:8000
   ```

   This is already configured in `src/services/api.js`:
   ```javascript
   baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000",
   ```

## 🏃 Running the Application

### Option 1: Run Both Frontend and Backend (Recommended)

```bash
# From root directory
npm run dev
```

This will start both:
- **Backend**: `http://localhost:8000`
- **Frontend**: `http://localhost:5173`

### Option 2: Run Separately

#### Start Backend

```bash
cd backend

# Activate virtual environment
source venv/bin/activate  # or venv\Scripts\activate on Windows

# Run FastAPI server
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: `http://localhost:8000`

#### Start Frontend

```bash
cd frontend

# Development server
npm run dev

# Production build
npm run build
npm run preview
```

Frontend will be available at: `http://localhost:5173`

### Option 3: Build for Production

```bash
# Build frontend
npm run build

# The backend can be deployed as-is with:
# python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## 📡 API Documentation

### Base URL
```
http://localhost:8000
```

### Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/register` - User registration

#### Predictions
- `POST /api/predictions/predict` - Get revenue prediction
  ```json
  {
    "route_id": 1,
    "date": "2024-01-01",
    "day_of_week": "Monday",
    "vehicle_count": 10,
    "fuel_price": 150
  }
  ```

#### Data Management
- `GET /api/data/history` - Get prediction history
- `POST /api/data/upload` - Upload dataset
- `GET /api/data/export` - Export historical data

#### Dashboard
- `GET /api/dashboard/metrics` - Get dashboard metrics
- `GET /api/dashboard/charts` - Get chart data

### API Responses

All responses follow this format:

**Success (200)**
```json
{
  "status": "success",
  "data": { ... },
  "message": "Operation completed"
}
```

**Error (400/500)**
```json
{
  "status": "error",
  "message": "Error description",
  "error_code": "ERROR_CODE"
}
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  username VARCHAR UNIQUE NOT NULL,
  email VARCHAR UNIQUE NOT NULL,
  password_hash VARCHAR NOT NULL,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Predictions Table
```sql
CREATE TABLE predictions (
  id INTEGER PRIMARY KEY,
  user_id INTEGER FOREIGN KEY,
  route_id INTEGER,
  predicted_revenue FLOAT,
  actual_revenue FLOAT,
  prediction_date DATE,
  created_at TIMESTAMP
);
```

### Transport Data Table
```sql
CREATE TABLE transport_data (
  id INTEGER PRIMARY KEY,
  route_id INTEGER,
  date DATE,
  revenue FLOAT,
  vehicle_count INTEGER,
  fuel_price FLOAT,
  day_of_week VARCHAR,
  created_at TIMESTAMP
);
```

## 🤖 ML Model

### Model Details

- **Algorithm**: Random Forest Regressor
- **Features Used**: 
  - Route ID
  - Date/Day of Week
  - Vehicle Count
  - Fuel Price
  - Historical Revenue

- **Model Location**: `backend/app/ml/revenue_model.pkl`
- **Training Data**: `backend/dataset/kenya_public_transport_full_dataset.csv`

### Training the Model

```bash
cd backend
python app/ml/train_model.py
```

This will:
1. Load the dataset from `dataset/kenya_public_transport_full_dataset.csv`
2. Preprocess and prepare features
3. Train the Random Forest model
4. Save the model to `app/ml/revenue_model.pkl`
5. Display model performance metrics

### Model Prediction

The prediction endpoint uses the trained model:

```bash
curl -X POST "http://localhost:8000/api/predictions/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "route_id": 1,
    "date": "2024-01-15",
    "day_of_week": "Monday",
    "vehicle_count": 10,
    "fuel_price": 150
  }'
```

## 📖 Usage Guide

### 1. Login
- Open the application at `http://localhost:5173`
- Enter your credentials
- Click "Login"

### 2. Dashboard
- View overall metrics and charts
- See recent predictions
- Monitor system performance

### 3. Predict Revenue
- Navigate to "Predict Revenue" page
- Enter route details and parameters
- Click "Predict" to get revenue forecast
- View prediction results and confidence intervals

### 4. Upload Dataset
- Go to "Upload Dataset" page
- Select your CSV file
- Review the data mapping
- Click "Upload" to process the data

### 5. View History
- Access "History" page
- Filter predictions by date range
- Export data for analysis

## 🔧 Troubleshooting

### Backend Issues

**Problem**: `ModuleNotFoundError: No module named 'fastapi'`
```bash
# Solution: Install dependencies
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

**Problem**: Port 8000 already in use
```bash
# Solution: Use a different port
python -m uvicorn app.main:app --port 8001
```

**Problem**: Database connection error
```bash
# Solution: Check DATABASE_URL in .env
# Ensure the database file has write permissions
chmod 755 backend/
```

### Frontend Issues

**Problem**: `npm: command not found`
```bash
# Solution: Install Node.js from https://nodejs.org/
```

**Problem**: Port 5173 already in use
```bash
# Solution: Run on different port
npm run dev -- --port 3000
```

**Problem**: CORS errors
```bash
# Solution: Update CORS_ORIGINS in backend/.env
CORS_ORIGINS=["http://localhost:3000"]
```

### ML Model Issues

**Problem**: `FileNotFoundError: revenue_model.pkl`
```bash
# Solution: Train the model first
cd backend
python app/ml/train_model.py
```

**Problem**: Poor prediction accuracy
```bash
# Solution: Retrain with more/better data
# Ensure dataset has enough samples and good quality features
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/Transit-AI.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, readable code
   - Add comments for complex logic
   - Follow project conventions

4. **Commit your changes**
   ```bash
   git commit -m "Add your descriptive message"
   ```

5. **Push to the branch**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Describe your changes clearly
   - Reference any related issues

### Coding Standards
- Use meaningful variable and function names
- Keep functions small and focused
- Add docstrings to functions
- Write unit tests for new features
- Follow PEP 8 for Python code
- Use ESLint for JavaScript code

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Marylyne Mutindi** and *Martin Mbithi*

## 📧 Support

For questions, issues, or suggestions:
- Create an issue on GitHub
- Email: marylyne.mutindi@example.com
- Check existing documentation and FAQs

## 🎯 Roadmap

- [ ] Real-time data streaming
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] API rate limiting
- [ ] Admin panel enhancements
- [ ] Predictive maintenance alerts
- [ ] Integration with real transport APIs

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Scikit-learn Documentation](https://scikit-learn.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

---

**Last Updated**: May 2026
**Version**: 1.0.0

# Flask + React Comment Management System

A full-stack web application for managing comments on tasks with CRUD operations.

## Project Structure

```
├── backend/                 # Flask API server
│   ├── app/
│   │   ├── models/         # Database models
│   │   ├── routes/         # API endpoints
│   │   └── __init__.py     # App factory
│   ├── tests/              # Backend tests
│   ├── requirements.txt    # Python dependencies
│   └── run.py             # Flask entry point
├── frontend/               # React client
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service layer
│   │   └── types/         # TypeScript types
│   ├── package.json       # Node dependencies
│   └── public/            # Static assets
└── README.md              # This file
```

## Setup Instructions

### Backend Setup
1. Navigate to backend directory: `cd backend`
2. Create virtual environment: `python -m venv venv`
3. Activate virtual environment: `venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
4. Install dependencies: `pip install -r requirements.txt`
5. Initialize database: `flask db upgrade`
6. Run server: `flask run`

Backend will be available at: http://localhost:5000

### Frontend Setup
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm start`

Frontend will be available at: http://localhost:3000

### Running Tests
```bash
cd backend
pytest tests/
```

## API Endpoints

- `POST /api/comments` - Add a comment for a task
- `GET /api/comments/<task_id>` - Get all comments for a task
- `PUT /api/comments/<comment_id>` - Edit an existing comment
- `DELETE /api/comments/<comment_id>` - Delete a comment

## Features

- Full CRUD operations for comments
- Task-based comment organization
- Real-time UI updates
- Error handling and loading states
- Comprehensive test coverage
- Clean, responsive design

## Task 1 – Comments API
- Implemented CRUD endpoints for comments using Flask.
- Added pytest-based automated tests.

# ✨ Modern Kids Blog Application

A full-stack, visually immersive blog application designed for kids, featuring a 3D-enhanced frontend and a robust FastAPI backend. This project showcases modern web development practices, including real-time 3D graphics, smooth animations, and secure authentication.

---

## 🚀 Features

- **Interactive 3D UI**: Built with React Three Fiber and Three.js for a playful, engaging experience.
- **Dynamic Animations**: Seamless transitions and interactive elements powered by Framer Motion.
- **Secure Authentication**: JWT-based login and registration system.
- **Full CRUD Functionality**: Create, read, and delete blog posts with ease.
- **Responsive Design**: Optimized for various screen sizes using modern CSS techniques.
- **Production-Ready Backend**: High-performance API built with FastAPI and SQLAlchemy.
- **Comprehensive Testing**: Robust test suite covering critical user flows and API endpoints.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **3D Graphics**: [Three.js](https://threejs.org/) & [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS with modern layout techniques.

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/)
- **ORM**: [SQLAlchemy](https://www.sqlalchemy.org/)
- **Database**: [SQLite](https://www.sqlite.org/) (for development/simplicity)
- **Security**: [Passlib](https://passlib.readthedocs.io/) (bcrypt) & [python-jose](https://python-jose.readthedocs.io/) (JWT)
- **Testing**: [Pytest](https://docs.pytest.org/)

---

## 📦 Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/SagarThalkiya/Kids-blog-app.git
cd Kids-blog-app
```

### 2. Backend Setup
```bash
# Create a virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# Unix/macOS:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup
```bash
cd blog-frontend
npm install
```

---

## 🏃‍♂️ Running the Application

### Start the Backend
From the root directory:
```bash
# Using the provided batch script (Windows)
.un_backend.bat

# OR manually
uvicorn blog_backend.main:app --reload
```
The API will be available at `http://localhost:8000`. You can view the interactive documentation at `http://localhost:8000/docs`.

### Start the Frontend
In a new terminal:
```bash
cd blog-frontend
npm run dev
```
The application will be running at `http://localhost:5173`.

---

## 🧪 Testing

The project includes comprehensive smoke and flow tests.
```bash
# Run all tests
pytest
```

---

## 📂 Project Structure

```text
.
├── blog_backend/          # FastAPI application
│   ├── routers/           # API route handlers
│   ├── models.py          # SQLAlchemy database models
│   ├── schemas.py         # Pydantic data validation schemas
│   └── main.py            # Application entry point
├── blog-frontend/         # React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   └── App.tsx        # Main application logic
├── tests/                 # Pytest test suite
└── requirements.txt       # Python dependencies
```

---

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

Built with ❤️ for the next generation of bloggers.

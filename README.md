# Admin Panel with Dynamic Backend

A full-stack Admin Panel solution featuring a robust Node.js backend with dynamic database support (MongoDB & PostgreSQL) and a modern React frontend.

## 🚀 Features

-   **Authentication**: Secure JWT-based login with Access & Refresh tokens.
-   **RBAC**: Comprehensive Role-Based Access Control (Users, Roles, Permissions).
-   **Database Agnostic**: Switch between **MongoDB** and **PostgreSQL** instantly via environment variables.
-   **Admin Panel**: React (Vite) + Tailwind CSS dashboard for managing users and roles.
-   **Dockerized**: Full containerization for easy deployment.
-   **Secure**: Implements Helmet, CORS, Rate Limiting, and secure headers.

## 🛠️ Tech Stack

-   **Backend**: Node.js, Express, TypeScript, Mongoose, Sequelize.
-   **Frontend**: React 19, Vite, Tailwind CSS, Axios, React Router.
-   **Databases**: MongoDB (default), PostgreSQL.
-   **DevOps**: Docker, Docker Compose.

---

## 🏁 Getting Started

### Option 1: Run with Docker (Recommended)

The easiest way to run the entire stack (Frontend + Backend + MongoDB).

1.  **Prerequisites**: Ensure [Docker Desktop](https://www.docker.com/products/docker-desktop) is installed and running.
2.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd my-gsd-test
    ```
3.  **Start the application**:
    ```bash
    docker-compose up --build
    ```
4.  **Access the App**:
    -   **Frontend**: [http://localhost:80](http://localhost:80)
    -   **Backend API**: [http://localhost:5000](http://localhost:5000)

---

### Option 2: Run Locally (Manual Setup)

If you prefer to run services individually without Docker.

#### 1. Backend Setup (`core-backend`)

1.  Navigate to the backend folder:
    ```bash
    cd core-backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure Environment:
    -   Copy `.env.example` to `.env`:
        ```bash
        cp .env.example .env
        ```
    -   **Select Database**:
        -   For **MongoDB**: Set `DB_TYPE=mongo` (Start local Mongo or use Atlas URI).
        -   For **PostgreSQL**: Set `DB_TYPE=postgres` and configure `DB_HOST`, `DB_USER`, etc.
4.  Start the server:
    ```bash
    npm run dev
    ```

#### 2. Frontend Setup (`admin-panel`)

1.  Navigate to the frontend folder:
    ```bash
    cd admin-panel
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Access at [http://localhost:5173](http://localhost:5173).

---

## ⚙️ Configuration

Manage database connections via `core-backend/.env`:

**MongoDB Mode (Default)**
```ini
DB_TYPE=mongo
MONGO_URI=mongodb://localhost:27017/my-gsd-test
```

**PostgreSQL Mode**
```ini
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=my_gsd_test
DB_USER=postgres
DB_PASSWORD=secret
```

---

## 📂 Project Structure

```
my-gsd-test/
├── admin-panel/        # React Frontend
│   ├── src/           
│   └── public/
├── core-backend/       # Node.js Backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/     # Mongo & SQL Models
│   │   ├── repositories/ # DB Adapter Layer
│   │   └── services/
│   └── Dockerfile
├── docs/               # Documentation
│   └── API.md          # API Endpoint Reference
└── docker-compose.yml  # Orchestration
```

## 📚 Documentation

For detailed API usage, check [docs/API.md](docs/API.md).

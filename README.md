# School Management API

A RESTful API built with **Node.js + Express + MySQL** to manage school data with proximity-based listing.

Deployed on Render: [https://school-management-api-iork.onrender.com](https://school-management-api-iork.onrender.com)

Postman collection link: [postman-collection](https://samanpandey-in-1849322.postman.co/workspace/Saman-Pandey's-Workspace~ace28e28-4aeb-4708-84f9-c68703d2e95f/collection/49552391-27096cbc-0796-4e0e-8b66-3cc0670fd1f3?action=share&source=copy-link&creator=49552391)

Collection json file: `school-api.postman_collection.json`
---

## Project Structure

```
school-management-api/
├── src/
│   ├── app.js                    # Entry point
│   ├── config/
│   │   └── db.js                 # MySQL connection pool
│   ├── controllers/
│   │   └── schoolController.js   # Business logic
│   ├── middleware/
│   │   └── validate.js           # express-validator rules
│   ├── routes/
│   │   └── schoolRoutes.js       # Route definitions
│   └── utils/
│       └── distance.js           # Haversine formula
├── init.sql                      # DB + table creation script
├── .env                          # Environment variables (update this!)
├── .env.example                  # Template
├── package.json
└── README.md
```

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Open `.env` and fill in your Docker MySQL credentials:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306        # Change if your Docker container maps a different port
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=school_db
```

### 3. Initialize the database

#### Option A — Run the SQL script directly
```bash
# Connect to your Docker MySQL container
docker exec -i <container_name> mysql -u root -p < init.sql
```

#### Option B — Run manually via MySQL client
```sql
CREATE DATABASE IF NOT EXISTS school_db;
USE school_db;

CREATE TABLE IF NOT EXISTS schools (
  id         INT           NOT NULL AUTO_INCREMENT,
  name       VARCHAR(255)  NOT NULL,
  address    VARCHAR(500)  NOT NULL,
  latitude   FLOAT         NOT NULL,
  longitude  FLOAT         NOT NULL,
  created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);
```

### 4. Start the server
```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

You should see:
```
MySQL connected successfully
Server running on http://localhost:3000
```

---

## API Reference

### `POST /addSchool`
Add a new school to the database.

**Request Body (JSON):**
```json
{
  "name": "Mumbai International School",
  "address": "Bandra West, Mumbai, Maharashtra 400050",
  "latitude": 19.0596,
  "longitude": 72.8295
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Mumbai International School",
    "address": "Bandra West, Mumbai, Maharashtra 400050",
    "latitude": 19.0596,
    "longitude": 72.8295
  }
}
```

**Validation Rules:**
| Field     | Type   | Rules                            |
|-----------|--------|----------------------------------|
| name      | string | Required, max 255 chars          |
| address   | string | Required, max 500 chars          |
| latitude  | float  | Required, between -90 and 90     |
| longitude | float  | Required, between -180 and 180   |

---

### `GET /listSchools`
Fetch all schools sorted by proximity to the user's location.

**Query Parameters:**
| Param     | Type  | Description         |
|-----------|-------|---------------------|
| latitude  | float | User's latitude     |
| longitude | float | User's longitude    |

**Example:**
```
GET /listSchools?latitude=19.1136&longitude=72.8697
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "5 school(s) found",
  "user_location": { "latitude": 19.1136, "longitude": 72.8697 },
  "data": [
    {
      "id": 3,
      "name": "Kendriya Vidyalaya",
      "address": "IIT Campus, Powai, Mumbai",
      "latitude": 19.1335,
      "longitude": 72.9129,
      "distance_km": 4.12
    }
  ]
}
```

> Schools are sorted by `distance_km` in ascending order using the **Haversine formula**.

---

## Docker MySQL Quick Reference

```bash
# Pull and run MySQL 8 in Docker
docker run --name mysql-school \
  -e MYSQL_ROOT_PASSWORD=yourpassword \
  -e MYSQL_DATABASE=school_db \
  -p 3306:3306 \
  -d mysql:8

# Import init.sql
docker exec -i mysql-school mysql -u root -pyourpassword < init.sql

# Check tables
docker exec -it mysql-school mysql -u root -pyourpassword school_db -e "SHOW TABLES;"
```

---

## Postman Collection

Import `school-api.postman_collection.json` into Postman.

- Update the `baseUrl` collection variable to your server URL.
- All endpoints, example payloads, and expected responses are included.

---

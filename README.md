# KnowHow — Migrated Stack

**Original:** Node.js + Express + EJS + MongoDB  
**New Stack:** Spring Boot + MySQL (backend) · React + Vite (frontend)

---

## Project Structure

```
knowhow-migrated/
├── backend/          ← Spring Boot REST API
└── frontend/         ← React (Vite) SPA
```

---

## Backend Setup (Spring Boot)

### Prerequisites
- Java 17+
- Maven 3.8+
- MySQL 8.0+

### 1. Configure MySQL
Update `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/knowhow_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

Alternatively run the provided schema manually:
```bash
mysql -u root -p < backend/src/main/resources/schema.sql
```

### 2. Run the backend
```bash
cd backend
mvn spring-boot:run
```
Server starts on **http://localhost:8080**

### REST API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/users/signup` | Register new user |
| POST | `/api/users/login`  | Login |
| GET  | `/api/users/logout` | Logout |
| GET  | `/api/questions/{subject}` | Get all questions for a subject |
| POST | `/api/questions/{subject}/search` | Search question by text |
| POST | `/api/questions/{subject}` | Add a new question |
| POST | `/api/questions/answers` | Add an answer to a question |

**Subject values:** `physics` · `mathematics` · `english` · `chemistry` · `botany` · `zoology` · `computer`

---

## Frontend Setup (React)

### Prerequisites
- Node.js 18+

### 1. Install dependencies
```bash
cd frontend
npm install
```

### 2. Run the dev server
```bash
npm run dev
```
App opens at **http://localhost:3000**

> The Vite dev server proxies `/api` requests to `http://localhost:8080`, so no CORS issues during development.

### 3. Build for production
```bash
npm run build
```

---

## Feature Parity

| Original Feature | Migrated |
|-----------------|---------|
| User signup / login / logout | ✅ |
| 7 subject Q&A pages | ✅ |
| Add questions | ✅ |
| Add answers | ✅ |
| Search questions | ✅ |
| Voice to text (search) | ✅ Web Speech API |
| Subject sidebar navigation | ✅ |

## Production Notes
- **Password hashing:** The current code stores plain-text passwords. Add `spring-boot-starter-security` + `BCryptPasswordEncoder` before going to production.
- **JWT Auth:** Replace `sessionStorage` with a proper JWT token flow using Spring Security.
- **CORS:** Update `cors.allowed-origins` in `application.properties` to your production frontend URL.

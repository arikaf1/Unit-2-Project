# Application Guru
A full-stack job board and application tracking web application built with React, Spring Boot, and MySQL. Application Guru emphasizes upfront transparency on pay, hours, interview rounds, and company reviews while letting job seekers track their application stages.

## Tech Stack
- **Frontend:** React (Vite), React Router, JavaScript, CSS3
- **Backend:** Java, Spring Boot, Spring Web, Spring Data JPA (Hibernate)
- **Database:** MySQL 8

## Key Features
- **Transparent Job Board:** View upfront salary, schedule/work model, interview rounds, and employee reviews.
- **Job Management (CRUD):** Add custom job listings, edit existing postings, and delete listings persisted in MySQL.
- **Unified Filtering:** Filter jobs by high pay, remote/hybrid work models, or full-time/flexible schedules.
- **Application Status Tracker:** Apply with One-Click Apply or log applications manually, update interview stages (`Applied`, `Interviewing`, `Offered`, `Closed`), log interview dates, and remove entries.

## Setup & Installation
### 1. MySQL Database Setup
1. Open MySQL Workbench and create a schema named `application_guru`:
   ```sql
   CREATE DATABASE application_guru;

### 2. Backend Setup (`application-guru-backend`)
1. Open the `application-guru-backend` folder in IntelliJ IDEA.
2. Set the `MYSQL_PASSWORD` environment variable in your Run Configuration to match your local MySQL password.
3. Run `ApplicationGuruBackendApplication` (starts on `http://localhost:8080` and auto-seeds starter job listings).

### 3. Frontend Setup (`application-guru-frontend`)
1. Open the `application-guru-frontend` folder in VS Code.
2. Install dependencies and start the development server:
   ```bash
   npm install
   npm run dev

## API Endpoints
### Job Listings (`/api/jobs`)

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/jobs` | Retrieve all job listings |
| `GET` | `/api/jobs/{id}` | Retrieve a single job listing by ID |
| `POST` | `/api/jobs` | Create a new job listing |
| `PUT` | `/api/jobs/{id}` | Update an existing job listing |
| `DELETE` | `/api/jobs/{id}` | Delete a job listing |

### Applications (`/api/applications`)

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/applications` | Retrieve all tracked applications |
| `POST` | `/api/applications` | Log a new job application |
| `PUT` | `/api/applications/{id}` | Update application stage or interview details |
| `DELETE` | `/api/applications/{id}` | Delete a tracked application |

## Future Enhancements
- User authentication and personalized applicant profiles
- Keyword and location-based search filtering
- Automated email reminders for upcoming interview dates

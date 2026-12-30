<div align="center">

# Application Guru
### Upfront Job Board & Application Status Tracker

[About](#about-the-project) • [Features](#features) • [Key Visuals](#key-visuals) • [Tech Stack](#tech-stack) • [Installation](#prerequisites--installation) • [Database](#database-structure-erd) • [API](#api-endpoints) • [Future Features](#future-features)

</div>

---

## About the Project

**Application Guru** is a full-stack job board and application tracking web application built with React, Spring Boot, and MySQL. Many job boards hide salary ranges, weekly hours, and interview steps until late in the hiring process. Application Guru puts pay, schedule expectations, interview rounds, and employee reviews right on each job card so job seekers can compare roles upfront, apply in one click, and track every application stage in one place.

> [!TIP]
> **Live Frontend Demo:** [View Application Guru on Vercel](https://unit-2-project-three.vercel.app/)

---

## Features

### Transparent Job Board
- **Upfront Role Cards:** Displays salary, weekly schedule/work model, interview rounds, and employee reviews on every listing.
- **Unified Filter Dropdown:** Filters roles dynamically by High-Paying Roles, Remote, Hybrid, Full-Time (40 hrs), or Flexible Hours without reloading the page.
- **Responsive & Accessible Layout:** Adapts across desktop, tablet (`768px`), and mobile (`480px`) breakpoints with semantic HTML and image `alt` text.
- **Full CRUD Persistence:** Create custom job postings, edit existing details inline, and delete listings stored in MySQL.

### Application Status Tracker
- **One-Click Apply & Manual Logging:** Apply directly from any job card or log an external application with inline validation feedback.
- **Stage & Interview Tracking:** Update application stages (`Applied`, `Interviewing`, `Offered`, `Closed`), edit titles/companies, log interview dates, and remove entries.

---

## Key Visuals

### Wireframes & ERD Deck
- [View Digital Wireframes & ERD (Figma Deck)](https://www.figma.com/deck/h0F578ZCmLHOLPWCmd3SaQ/Unit-Two-Final-Project-Layout?node-id=1-2&t=bpoy8YImb8r9twzr-1)

### Preview of UI
> Click any page below to expand or collapse its screenshot.

<details>
<summary><b>Home</b></summary>
<br>
<img src="docs/home.png.png" alt="Application Guru Home page showing the Team Workplace banner, unified filter dropdown, and Add Custom Job form" width="100%">
</details>

<details>
<summary><b>About Mission</b></summary>
<br>
<img src="docs/about-mission.png.png" alt="Application Guru About Mission page explaining upfront job transparency and contact email" width="100%">
</details>

<details>
<summary><b>Status Tracker</b></summary>
<br>
<img src="docs/status-tracker.png.png" alt="Application Guru Status Tracker page showing the Log an Application Entry form and stage selector" width="100%">
</details>

---

## Tech Stack

### Front End

| Technology | Description |
| :--- | :--- |
| **JavaScript (ES6+)** | Core language powering dynamic UI state and async `fetch()` requests |
| **React** | Component-based UI using functional components and hooks (`useState`, `useEffect`) |
| **React Router** | Client-side routing across Home (`/`), About Mission (`/about`), and Status Tracker (`/tracker`) |
| **Vite** | Fast local development server and production bundler |
| **CSS3** | Responsive styling with Flexbox, hover transitions, and media queries (`768px`, `480px`) |

### Back End & Database

| Technology | Description |
| :--- | :--- |
| **Java** | Object-oriented language powering the REST API |
| **Spring Boot** | Rapid setup for RESTful controllers and CORS configuration |
| **Maven** | Build automation and dependency management |
| **Hibernate / Spring Data JPA** | ORM mapping `JobListing` and `Application` entities to relational tables |
| **MySQL 8** | Persistent relational database storing job listings and tracked applications |

---

## Prerequisites & Installation

> [!NOTE]
> To run the full project locally, you will need **Node.js**, **npm**, **Java JDK**, **Maven**, and **MySQL Server 8.0+**.

### Back End Setup (Java / Spring Boot / MySQL)
1. Clone the repository and move into the backend directory:
   ```bash
   git clone https://github.com
   cd Unit-2-Project/application-guru-backend
   ```
2. Create a MySQL database named `application_guru`:
   ```sql
   CREATE DATABASE application_guru;
   ```
3. Set the `MYSQL_PASSWORD` environment variable in IntelliJ IDEA (or your terminal) to match your local MySQL password.
4. Run `ApplicationGuruBackendApplication` in IntelliJ (or run `mvn spring-boot:run`). Hibernate creates the tables and seeds starter job listings automatically when `job_listings` is empty.

🟢 The API runs on `http://localhost:8080`.

> [!WARNING]
> If the backend fails to start with a database connection error, double-check that MySQL Server is running and that `MYSQL_PASSWORD` matches your local `root` password.

### Front End Setup (React / Vite)
1. Navigate to the frontend directory:
   ```bash
   cd ../application-guru-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

🟢 The frontend runs on `http://localhost:5173`.

---

## Database Structure (ERD)

This project uses a MySQL database with two entities managed by Hibernate:
1. **JobListing ↔ Application:** One-to-Many (`@ManyToOne` on `job_listing_id`, nullable so manually logged applications also save cleanly)

<details>
<summary><b>Click here to toggle view of ERD link & schema</b></summary>
<br>

- [View Entity Relationship Diagram (included in the Figma Deck)](https://www.figma.com/deck/h0F578ZCmLHOLPWCmd3SaQ/Unit-Two-Final-Project-Layout?node-id=1-2&t=bpoy8YImb8r9twzr-1)

```mermaid
erDiagram
    job_listings ||--o{ applications : "has many"
    job_listings {
        BIGINT id PK
        VARCHAR title
        VARCHAR company
        VARCHAR pay
        VARCHAR hours
        VARCHAR interview
        VARCHAR review
    }
    applications {
        BIGINT id PK
        VARCHAR title
        VARCHAR company
        VARCHAR status
        VARCHAR date_applied
        VARCHAR interview_date
        VARCHAR notes
        BIGINT job_listing_id FK "nullable"
    }
```

</details>

---

## API Endpoints

### Job Listings (`/api/jobs`)

| HTTP Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| 🟢 `GET` | `/api/jobs` | Retrieve all job listings | 🔵 Public |
| 🟢 `GET` | `/api/jobs/{id}` | Retrieve a single job listing by ID | 🔵 Public |
| 🟡 `POST` | `/api/jobs` | Create a new job listing | 🔵 Public |
| 🟡 `PUT` | `/api/jobs/{id}` | Update an existing job listing | 🔵 Public |
| 🔴 `DELETE` | `/api/jobs/{id}` | Delete a job listing by ID | 🔵 Public |

### Applications (`/api/applications`)

| HTTP Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| 🟢 `GET` | `/api/applications` | Retrieve all tracked applications | 🔵 Public |
| 🟡 `POST` | `/api/applications` | Log a new job application | 🔵 Public |
| 🟡 `PUT` | `/api/applications/{id}` | Update stage, title, company, or interview date | 🔵 Public |
| 🔴 `DELETE` | `/api/applications/{id}` | Delete a tracked application by ID | 🔵 Public |

---

## Future Features

### Deployment & Hosting
- Host the Spring Boot API and MySQL database online and connect the Vercel frontend via a `VITE_API_URL` environment variable

### Search & Filtering
- Add keyword search across job titles and companies
- Add dedicated location filtering alongside schedule and pay filters

### Accounts & Reminders
- Add user login and personal saved application trackers
- Add reminders for upcoming interview dates

---

## Designer & Author

- [@arikaf1](https://github.com)

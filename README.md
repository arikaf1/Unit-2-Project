## Project Overview
Application Guru is a full-stack job board and application tracking web app built with React, Spring Boot, and MySQL. Many job boards hide salary ranges, weekly hours, and interview steps until late in the hiring process. Application Guru puts pay, schedule expectations, interview rounds, and employee reviews right on each job card. Users can also add, edit, delete, and filter listings, apply in one click, and track each application's stage in one place.

## Wireframes
- [View Digital Wireframes]([PASTE_YOUR_WIREFRAME_LINK_HERE](https://www.figma.com/deck/h0F578ZCmLHOLPWCmd3SaQ/Unit-Two-Final-Project-Layout-ERD?node-id=27-102&t=bpoy8YImb8r9twzr-1))

## Entity Relationship Diagram (ERD)
- [View Entity Relationship Diagram (ERD)]([PASTE_YOUR_ERD_LINK_HERE](https://www.figma.com/deck/h0F578ZCmLHOLPWCmd3SaQ/Unit-Two-Final-Project-Layout-ERD?node-id=27-102&t=bpoy8YImb8r9twzr-1))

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

## Unsolved Problems & Future Features
- **Live backend hosting:** The React frontend is deployed on Vercel, while the Spring Boot API and MySQL database currently run locally on `http://localhost:8080`.
- **Future features:** User accounts and login, keyword and location search filtering, and email reminders for upcoming interviews.


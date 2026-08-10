# eRegistrar — Online Student Registration System (CS425)

A full-stack web application:
- **Backend:** Spring Boot (Spring Web MVC REST API) + Spring Data JPA + MySQL
- **Frontend:** Angular (standalone components)

Implements the 5 required use-cases + search (extra credit):
1. Homepage with a navigation bar
2. List all registered students (HTML table)
3. Register a new student (form)
4. Edit a student's data
5. Delete a student
6. **Search** students by name / student number (extra credit)

---

## Prerequisites
- **JDK 17+** and **Apache Maven 3.x**
- **MySQL Server** running on `localhost:3306` (root user; this config assumes an empty password)
- **Node.js 18+** and **Angular CLI** (`npm install -g @angular/cli`)

## Project layout
```
eRegistrar/
├── eregistrar-backend/    Spring Boot REST API  (port 8080)
├── eregistrar-frontend/   Angular application   (port 4200)
├── screenshots/           <-- put your screen captures here
└── README.md
```

---

## 1) Run the backend (REST API)
```bash
cd eregistrar-backend
mvn spring-boot:run
```
- The database `eregistrardb` is auto-created (`createDatabaseIfNotExist=true`), and Hibernate
  creates the `student` table. Three sample students are seeded on first run.
- API base URL: **http://localhost:8080/api/students**
- If your MySQL root has a password, set it in
  `eregistrar-backend/src/main/resources/application.properties`
  (`spring.datasource.password=...`).

### REST endpoints
| Method | URL | Purpose |
|--------|-----|---------|
| GET    | `/api/students`            | list all |
| GET    | `/api/students/{id}`       | get one |
| POST   | `/api/students`            | create |
| PUT    | `/api/students/{id}`       | update |
| DELETE | `/api/students/{id}`       | delete |
| GET    | `/api/students/search?keyword=` | search |

## 2) Run the frontend (Angular)
```bash
cd eregistrar-frontend
npm install        # restores dependencies (node_modules is not included in the zip)
ng serve
```
Open **http://localhost:4200** — this is the homepage with the navigation bar.
(CORS is already configured on the backend to allow `http://localhost:4200`.)

## Using the app
- **Home** — landing page with the nav bar and shortcuts.
- **List Students** — table of all students, with a search box and Edit/Delete buttons.
- **Register Student** — form (International uses Yes/No radio buttons).
- **Edit** — same form pre-filled; saves updates.
- **Delete** — removes a student (with a confirm prompt).

## Student data specification
| field | required | notes |
|-------|----------|-------|
| studentId | (PK) | auto-generated |
| studentNumber | ✔ | e.g. 000-61-0001, unique |
| firstName | ✔ | |
| middleName | ✖ | |
| lastName | ✔ | |
| cgpa | ✖ | e.g. 3.78 |
| enrollmentDate | ✔ | e.g. 2019-05-12 |
| isInternational | ✔ | Yes/No (radio) → stored as boolean `international` |

## Submitting
Take screenshots of each screen (home, list, add, edit, delete, search) into the
`screenshots/` folder, then zip the whole `eRegistrar` folder as **eregistrar.zip**
and/or push to GitHub and submit the URL to Sakai.

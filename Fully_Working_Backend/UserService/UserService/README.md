# user-service (Member 1 — User Profile Management)

Spring Boot microservice covering the `users` table and all the APIs assigned
to Member 1 in the team allocation doc.

## 1. Prerequisites
- JDK 17+
- Maven 3.8+ (or just use your IDE's bundled Maven)
- MySQL 8 running locally

## 2. Create the database
You don't have to create the `users` table by hand — Hibernate does it for you
(`spring.jpa.hibernate.ddl-auto: update` in `application.yml`). You only need
the schema/database itself:

```sql
CREATE DATABASE IF NOT EXISTS chatapp_users;
```

## 3. Set your MySQL credentials
Open `src/main/resources/application.yml` and set your real MySQL username/password:

```yaml
spring:
  datasource:
    username: root
    password: your_mysql_password_here
```

## 4. Run it
```bash
mvn spring-boot:run
```
The service starts on **http://localhost:8081**.

## 5. Endpoints

| Method | Path                     | Auth header  | Body                                   |
|--------|--------------------------|--------------|-----------------------------------------|
| POST   | /users                   | none         | CreateUserRequest                       |
| GET    | /users                   | none         | —                                        |
| GET    | /users/{id}              | none         | —                                        |
| PUT    | /users/{id}              | none         | UpdateUserRequest                       |
| DELETE | /users/{id}              | none         | —                                        |
| PUT    | /users/name              | X-Auth-Id    | { "name": "..." }                       |
| PUT    | /users/bio               | X-Auth-Id    | { "bio": "..." }                        |
| PUT    | /users/phone             | X-Auth-Id    | { "phone": "..." }                      |
| PUT    | /users/profile-picture   | X-Auth-Id    | { "profilePicture": "https://..." }     |

`X-Auth-Id` is the header the API Gateway will attach once it validates a JWT
against the .NET Auth Service. Until that's wired up, just pass it manually
when testing (see curl examples below).

## 6. Try it with curl

**Create a user:**
```bash
curl -X POST http://localhost:8081/users \
  -H "Content-Type: application/json" \
  -d '{"authId":"auth-123","name":"Priya Sharma","email":"priya@example.com","phone":"9876543210","bio":"Hey there!"}'
```

**Get all users:**
```bash
curl http://localhost:8081/users
```

**Get one user:**
```bash
curl http://localhost:8081/users/1
```

**Update name (acting as the currently logged-in user):**
```bash
curl -X PUT http://localhost:8081/users/name \
  -H "Content-Type: application/json" \
  -H "X-Auth-Id: auth-123" \
  -d '{"name":"Priya S."}'
```

**Delete a user:**
```bash
curl -X DELETE http://localhost:8081/users/1
```

## 7. Project layout
```
src/main/java/com/chatapp/userservice/
├── UserServiceApplication.java   # main class
├── entity/User.java              # maps to the users table
├── repository/UserRepository.java
├── dto/                          # request/response shapes, never expose the entity directly
├── mapper/UserMapper.java        # entity <-> DTO conversion
├── service/                      # business logic (interface + impl)
├── controller/UserController.java# all 9 endpoints
└── exception/                    # custom exceptions + @RestControllerAdvice handler
```

## 8. Next steps / things to wire up later
- Swap the hardcoded `X-Auth-Id` header read for real JWT validation once the
  gateway forwards a verified identity (or add a Feign/WebClient call to the
  Auth Service if you need to validate synchronously).
- Multipart file upload for the profile picture endpoint (currently expects a
  URL — e.g. after the client uploads to S3/Cloudinary directly).
- Register this service with the Spring Cloud API Gateway / Eureka once
  that's stood up.

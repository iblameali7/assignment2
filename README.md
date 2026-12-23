# Personal Portfolio Management System with Express.js

**Name:** Alinur Baidulla
**Group:** SE-2510

## Objective

A backend REST API for managing portfolio profiles, built with Node.js and Express using the MVC architecture. Each profile has an ID, name, email, professional title and biography.

## Steps

### 1. Initialize the project and install Express
Ran `npm init -y` and `npm install express`.

![Install](screenshots/install.png)

### 2. Project structure
The code is split into models, controllers, routes and middleware.

![Structure](screenshots/structure.png)

### 3. Create the Express server
`app.js` enables `express.json()`, mounts the profile routes on `/api/profiles` and listens on port 3000.

![Server](screenshots/server.png)

### 4. MVC and modular routing
- `models/profileModel.js` stores profiles in an in-memory array.
- `controllers/profileController.js` handles requests and prepares responses.
- `routes/profileRoutes.js` connects endpoints to controllers with `express.Router()`.

### 5. Middleware and error handling
`middleware/validateProfile.js` checks required fields before POST and PUT. `app.js` handles unknown routes (404) and has a centralized error handler (400 for broken JSON, 500 for unexpected errors).

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profiles | Retrieve all profiles |
| GET | /api/profiles/:id | Retrieve a specific profile |
| POST | /api/profiles | Create a new profile |
| PUT | /api/profiles/:id | Update a profile |
| DELETE | /api/profiles/:id | Delete a profile |

## Postman Testing

Get all profiles (200):
![Get all](screenshots/1.png)

Get one profile (200):
![Get one](screenshots/2.png)

Create a profile (201):
![Create](screenshots/3.png)

Update a profile (200):
![Update](screenshots/4.png)

Delete a profile (200):
![Delete](screenshots/5.png)

Profile not found (404):
![Not found](screenshots/6.png)

Missing fields (400):
![Missing fields](screenshots/7.png)

Invalid JSON (400):
![Invalid JSON](screenshots/8.png)

Unknown route (404):
![Unknown route](screenshots/9.png)

## How to run

```
npm install
node app.js
```
Open http://localhost:3000/api/profiles

## Summary

Built a profile management API with Express and separated it into model, controller, routes and middleware. Tested valid and invalid requests in Postman. Along the way I fixed a GitHub 403 error caused by being signed in to a different account.
# Full Stack Task Manager

## Features

* User Registration
* User Login
* JWT Authentication
* Create Tasks
* Get Tasks
* Delete Tasks

## Tech Stack

### Frontend

* React
* Axios
* Vite

### Backend

* Node.js
* Express.js
* MongoDB
* JWT

## Setup Instructions

### Backend

```bash
cd backend
npm install
node server.js
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Auth

* POST /api/v1/auth/register
* POST /api/v1/auth/login

### Tasks

* POST /api/v1/tasks
* GET /api/v1/tasks
* DELETE /api/v1/tasks/:id

## Scalability Notes

* Modular folder structure for easy expansion
* JWT authentication for secure API access
* MongoDB used for scalable document storage
* APIs are separated into controllers, routes, and models
* Future improvements:

  * Redis caching
  * Docker deployment
  * Load balancing
  * Microservices architecture


## Author

Sakshi Supekar

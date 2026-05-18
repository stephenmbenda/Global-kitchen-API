# The Global Kitchen API

A RESTful API for managing a digital cookbook.

## Tech Stack
- Node.js
- Express.js
- MongoDB with Mongoose
- dotenv

## Features
- Create, read, update, delete recipes
- Filter recipes by category
- Layered architecture (Routes, Controllers, Services, Models)
- MongoDB schema validation and indexing
- Global error handling

## Installation & Setup

1. Clone the repository
2. Run `npm install`
3. Create `.env` file with `PORT` and `MONGODB_URI`
4. Run `npm run dev`

## API Endpoints
- GET `/recipes` (optional `?category=...`)
- POST `/recipes`
- GET `/recipes/:id`
- PATCH `/recipes/:id`
- DELETE `/recipes/:id`
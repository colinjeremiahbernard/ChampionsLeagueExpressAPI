# Champions League Express API

This project is a RESTful API built with Express and TypeScript that manages data related to football players and clubs participating in the UEFA Champions League. It uses an in-memory data store and is structured for clarity, scalability, and easy integration with future database or frontend layers.

---

## Project Overview

The API provides endpoints to:

- Retrieve all players or a specific player by ID
- Add a new player
- Update a player's statistics
- Delete a player
- Retrieve a list of football clubs

All data is currently stored in memory using TypeScript models and arrays. The project is modular, with separate layers for routing, controllers, services, repositories, and models.

---

## Technologies Used

- Node.js
- Express
- TypeScript
- tsx (for development runtime)
- tsup (for production builds)
- dotenv (for environment configuration)

---
## Folder Structure

src/
├── controllers/
├── routes/
├── services/
├── repositories/
├── models/
├── utils/
├── app.ts
├── server.ts

## API Endpoints

### Players
- GET /api/players
- GET /api/players/:id
- POST /api/players
- PATCH /api/players/:id
- DELETE /api/players/:id

### Clubs
- GET /api/clubs

## Notes

- Data is stored in memory and resets on restart.
- No authentication yet.
- Ready for DB integration.

## Author

Colin – Backend developer focused on clean APIs and efficient tooling.



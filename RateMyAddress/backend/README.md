# RateMyAddress (Backend)

_This README.md assumes that you have already cloned the repo._

**Table of Content**

- [RateMyAddress (Backend)](#RateMyAddress-backend)
- [Setup Instructions](#setup-instructions)
- [API Endpoints](#api-endpoints)
- [App Design (Backend)](#app-design-backend)
  - [Design Patterns](#design-patterns)
  - [Folder Architecture](#folder-architecture)
  - [Tech Stack](#tech-stack)
  - [External APIs](#external-apis)

# Setup Instructions

1. Create `.env` files in `/backend` root directory.

Inside the `.env` file add the following variables:
```bash
MONGODB_URI=<Your MongoDB connection string>
SECRET=<Your secret key>
PORT=3001
```

2. In the `/backend` directory, install the required node modules.

```bash
npm install
```

3. Start the application.

```bash
npm run dev
```

And you are ready to start using the RateMyAddress Backend! The server application is running on http://localhost:3001

## API Endpoints

| Method | Endpoint         | Description                    |
|--------|------------------|-------------------------------|
| GET    | `/`              | Home route                    |
|        | `/api/users`     | CRUD operations for users     |
|        | `/api/flats`     | Resale flat listings dataset  |
|        | `/api/weather-stats` | Weather statistics dataset  |
|        | `/api/queries`   | User-submitted queries        |

# App Design (Backend)

## Design Patterns

1. **`Singleton`** for Database Implementation.
   a. Refer to `RateMyAddress/backend/index.js`
2. **`Facade Pattern`** via the Controllers.
   a. Refer to `RateMyAddress/backend/controllers/*.js`

## Folder Architecture

- `📁 /controllers`
  - Implements the Facade Pattern by abstracting and masking the complex underlying business logic and data manipulation from the frontend or API layer, providing a clean interface for route handlers.
- `📁 /models`
  - Defines the data schemas and models used for database interactions, typically with Mongoose.
  - Represents the structure of the data entities such as users, flats, or weather statistics, and enforces data validation and constraints.
- `📁 /routes`
  - Contains route definitions that expose RESTful API endpoints for communication between the frontend and backend.
  - Routes delegate requests to controller methods to handle business logic and responses.
  - Acts as the bridge connecting HTTP requests from clients to the appropriate backend functionality.
- `📁 /scripts`
  - Contains helper functions for cleaner code.
- `📁 /utils`
  - Contains utility modules and helper functions that provide commonly used functionality across the application.
  - Includes configuration management, environment variable handling, logging utilities, error handling helpers, and other reusable code snippets used by multiple parts of the application.

## Tech Stack

- Node.js  
- Express.js  
- MongoDB + Mongoose  
- dotenv  
- CORS

## External APIs

1. **Google Map API**
   1. Places API (https://developers.google.com/maps/documentation/places/web-service/place-types)
   2. Maps Javascript API (https://developers.google.com/maps/documentation/javascript/overview)
2. **Resale Flat Dataset**
   1. Resale flat prices Jan-2017 onwards(https://data.gov.sg/datasets?topics=housing&resultId=d_8b84c4ee58e3cfc0ece0d773c8ca6abc)
3. **Weather Dataset**
   1. Realtime Weather Forecast (https://data.gov.sg/collections/1459/view)
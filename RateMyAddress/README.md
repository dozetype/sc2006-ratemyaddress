# RateMyAddress 🗺️

Welcome to the official repository for NTU SC2006 Software Engineering group project **_RateMyAddress_**.

![AppPreview.png](./media/AppPreview.png)

<div align="center">
  <a href="https://youtu.be/iFE8Nd3rwok">Video on YouTube</a>
</div>

---

RateMyAddress is a **data-driven website** that provides rating based on factors that relevant to different Users.
This project applied **software engineering best practices** and **design patterns** to ensure high reliability, performance, and extensibility for future enhancements.


**Table of Content**

- [RateMyAddress 🗺️](#RateMyAddress-)
- [Setup Instructions](#setup-instructions)
    - [Frontend](#frontend)
    - [Backend](#backend)
- [Documentation](#documentation)
- [API Endpoints](#api-endpoints)
- [App Design](#app-design)
    - [Overview](#overview)
    - [Frontend](#frontend-1)
    - [Backend](#backend-1)
    - [Design Patterns](#design-patterns)
    - [SOLID Principles](#solid-principles)
    - [Tech Stack](#tech-stack)
- [External APIs](#external-apis)
- [Contributors](#contributors)

# Setup Instructions

## Frontend

1. Create `.env` files in `/frontend` root directory.

```bash
VITE_GOOGLE_APIKEY=<Your Google API key>
```
> **Note:** The `VITE_` prefix is required for environment variables in Vite-based React projects.

2. In the `/frontend` directory, install the required node modules.

```bash
npm install
```

3. Start the application.

```bash
npm run dev
```

And you are ready to start using the RateMyAddress Frontend! The server application is running on http://localhost:5173

## Backend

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

# Documentation

## API Endpoints

| Method | Endpoint         | Description                    |
|--------|------------------|-------------------------------|
| GET    | `/`              | Home route                    |
|        | `/api/users`     | CRUD operations for users     |
|        | `/api/flats`     | Resale flat listings dataset  |
|        | `/api/weather-stats` | Weather statistics dataset  |
|        | `/api/queries`   | User-submitted queries        |

# App Design

## Overview

![OverviewDiagram.png](./media/OverviewDiagram.png)

## Frontend

The frontend (React.js) mainly consists of the different **User Interfaces** (Screens), which are structured and categorized into **HomePageScreen**, **LikedPageScreen**, **LoginPageScreen** and **ProfilePageScreen** as designed in the class diagrams. They can be found in the `/src/screens` directory.

The `/src/App.jsx` is the entry point of the frontend application.

Other folders such as `/components`, `/services` and `/utils` contains helper files that makes the frontend code more organized and easier to read for ease of collaboration (as recommended by the React.js framework).

## Backend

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

## Design Patterns

1. **`Singleton`** for Database Implementation.
   a. Refer to `RateMyAddress/backend/index.js`
2. **`Facade Pattern`** via the Controllers.
   a. Refer to `RateMyAddress/backend/controllers/*.js`

## SOLID Principles

1. **`Single Responsibility Principle (SRP)`**
   a. Different packages with different distinct responsibilities are created. Specific classes in each package are responsible for a specific business model or logic group.
2. **`Open-Closed Principle (OCP)`**
   The software is open for extensions by using singleton (database) and facade pattern (controllers).
3. **`Liskov Substitution Principle (LSP)`** Derived components behave consistently when substituted to other parts of the code.
4. **`Interface Segregation Principle (ISP)`**
   Numerous small and specific interfaces used. For example in `frontend\src\screens\ProfilePageScreen.jsx`, handleChangeName
   , handleVerifyCurrentPassword and handleChangeEmail serve different roles.
5. **`Dependency Inversion Principle (DIP)`**
   High level and low level modules depends on abstractions through the use of the interfaces.

## Tech Stack

**Frontend:**

- React.js
- JavaScript
- Tailwind CSS

**Backend:**

- Node.js
- Express.js
- MongoDB + Mongoose
- dotenv
- CORS

# External APIs

1. **Google Map API**
    1. Places API (https://developers.google.com/maps/documentation/places/web-service/place-types)
    2. Maps Javascript API (https://developers.google.com/maps/documentation/javascript/overview)
2. **Resale Flat Dataset**
    1. Resale flat prices Jan-2017 onwards(https://data.gov.sg/datasets?topics=housing&resultId=d_8b84c4ee58e3cfc0ece0d773c8ca6abc)
3. **Weather Dataset**
    1. Realtime Weather Forecast (https://data.gov.sg/collections/1459/view)

# Contributors

The following contributors have contributed to the whole Software Developement Life-cycle, including (not exhausive):

1. Ideation and refinement
2. Generation of functional and non-funtional requirements
3. Generation of Use Cases and Descriptions
4. UI/UX Mockup and Prototyping (Figma)
5. Design of Architecture Diagram, Class Diagram, Sequence Diagrams, and Dialog Map Diagram
6. Development of Application
7. Black-box and White-box Testing
8. Documentations

| Name                           | GitHub Username                                         | Role       |
| ------------------------------ | ------------------------------------------------------ | ---------- |
| Chen Xing Wei                  | [dozetype](https://github.com/dozetype)                | Full-Stack |
| Agrawal Kush Varun             | [whupdido](https://github.com/whupdido)                | Full-Stack |
| Tan Chun Ee, Jovan             | [Wyvenroff](https://github.com/Wyvenroff)              | Frontend   |
| Ashfak Ahamed Mohamed Sultan   | [Ashfakcoding](https://github.com/Ashfakcoding)        | Frontend   |
| Isaac Wong Cheng Wei           | [freshtrim](https://github.com/freshtrim)              | Frontend   |
| Law Junwei, Daniel             | [Leinad0200](https://github.com/Leinad0200)            | Frontend   |
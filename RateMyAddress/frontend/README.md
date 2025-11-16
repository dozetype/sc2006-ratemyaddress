# RateMyAddress (Frontend)

_This README.md assumes that you have already cloned the repo._

**Table of Content**

- [RateMyAddress (Frontend)](#RateMyAddress-frontend)
- [Setup Instructions](#setup-instructions)
- [App Design (Frontend)](#app-design-frontend)
  - [Tech Stack](#tech-stack)
  - [External APIs](#external-apis)

# Setup Instructions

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

And you are ready to start using the RateMyAddress Frontend! The frontend application is running on http://localhost:5173/

# App Design (Frontend)

The frontend (React.js) mainly consists of the different **User Interfaces** (Screens), which are structured and categorized into **HomePageScreen**, **LikedPageScreen**, **LoginPageScreen** and **ProfilePageScreen** as designed in the class diagrams. They can be found in the `/src/screens` directory.

The `/src/App.jsx` is the entry point of the frontend application.

Other folders such as `/components`, `/services` and `/utils` contains helper files that makes the frontend code more organized and easier to read for ease of collaboration (as recommended by the React.js framework).

## Tech Stack

- React.js
- JavaScript
- Tailwind CSS

## External APIs

1. **Google Map API**
   1. Places API (https://developers.google.com/maps/documentation/places/web-service/place-types)
   2. Maps Javascript API (https://developers.google.com/maps/documentation/javascript/overview)
2. **Resale Flat Dataset**
   1. Resale flat prices Jan-2017 onwards(https://data.gov.sg/datasets?topics=housing&resultId=d_8b84c4ee58e3cfc0ece0d773c8ca6abc)
3. **Weather Dataset**
   1. Realtime Weather Forecast (https://data.gov.sg/collections/1459/view)

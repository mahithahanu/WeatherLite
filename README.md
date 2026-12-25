# WeatherLite – Real-Time Weather Forecasting Web Application

WeatherLite is a responsive weather forecasting web application developed using **React JS**. It allows users to check current weather conditions, search for cities around the world, view hourly and 7-day forecasts, and save their favourite cities for quick access.

The application integrates the free **Open-Meteo API** to retrieve weather information and provides a simple, user-friendly dashboard.

## Features

- **User Authentication:** Login and registration functionality.
- **Weather Dashboard:** Displays current temperature, weather conditions, humidity, wind speed, and feels-like temperature.
- **City Search:** Search and view weather information for different cities.
- **Hourly Forecast:** Displays upcoming hourly temperatures and precipitation probability.
- **7-Day Forecast:** Shows daily weather conditions with maximum and minimum temperatures.
- **Favourite Cities:** Add, view, and remove favourite cities.
- **Protected Routes:** Restricts access to dashboard pages until login.
- **Responsive UI:** Dark-themed interface with responsive layouts.
- **Logout:** Clears the login session and redirects to the login page.

## Technologies Used

| Technology | Purpose |
|---|---|
| React JS | Frontend development |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| React Router DOM | Navigation and routing |
| Open-Meteo API | Weather data |
| LocalStorage | Demo authentication and favourite cities |
| Lucide React | Icons |

## Project Structure

```text
WeatherLite/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Sidebar.css
│   │   └── ProtectedRoute.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Auth.css
│   │   ├── Dashboard.jsx
│   │   ├── Cities.jsx
│   │   ├── Favourites.jsx
│   │   └── Weather.css
│   │
│   ├── services/
│   │   └── weatherApi.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone [<your-github-repository-url>](https://github.com/mahithahanu/WeatherLite)
```

### 2. Navigate to the Project Folder

```bash
cd WeatherLite
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Required Packages

```bash
npm install react-router-dom lucide-react
```

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## API Integration

WeatherLite uses the free Open-Meteo API. No API key is required.

**Geocoding API:**

Used to retrieve city coordinates based on the entered city name.

```text
https://geocoding-api.open-meteo.com/v1/search
```

**Weather Forecast API:**

Used to retrieve current weather conditions, hourly forecasts, and daily forecasts.

```text
https://api.open-meteo.com/v1/forecast
```

The application first retrieves the geographical coordinates of a city and then uses those coordinates to fetch its weather information.

API Documentation: https://open-meteo.com/

## Application Workflow

1. Users register with their name, email, and password.
2. Registered users log in to access the application.
3. The dashboard displays weather information for the default city.
4. Users can search for different cities.
5. Weather information is fetched from the Open-Meteo API.
6. Users can add cities to their favourites.
7. Favourite cities are stored in browser LocalStorage.
8. Users can view or remove saved cities.

## Storage and Authentication

This project uses browser LocalStorage for basic demonstration purposes:

- User registration details are stored in LocalStorage.
- Login status is maintained using a session flag.
- Favourite cities are saved and retrieved using LocalStorage.

**Note:** This is a frontend demonstration project. Authentication is not production-secure because credentials are stored in browser LocalStorage. A backend authentication system with secure password hashing is required for real-world deployment.

##  Future Enhancements

- Backend integration for secure authentication.
- Database integration for user accounts and favourite cities.
- Weather alerts and notifications.
- Interactive weather maps.
- Improved weather icons and visualizations.
- User-specific favourite city synchronization.

## Learning Outcomes

Through this project, I gained practical experience in:

- Developing reusable components using React JS.
- Managing component state and lifecycle using React Hooks.
- Integrating third-party REST APIs.
- Implementing client-side routing and protected routes.
- Working with browser LocalStorage.
- Building responsive user interfaces using CSS.

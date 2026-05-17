# React Router Simple Navigation App

This is a simple React application that demonstrates navigation between pages using React Router DOM. The app includes multiple pages and a navigation menu that allows smooth transitions without page reloads.

## Features

- Home Page
- About Page
- Contact Page
- Navigation Menu
- Smooth navigation without page refresh

## Tech Stack

- React (Functional Components)
- React Router DOM
- JavaScript
- CSS

## Installation

Install dependencies first:

```bash
npm install react-router-dom
```

Then start the development server:

```bash
npm start
```

## Routing Setup

The app uses `BrowserRouter`, `Routes`, and `Route` to handle navigation between pages.

### Example Routes

- `/` → Home Page
- `/about` → About Page
- `/contact` → Contact Page

## Navigation

Navigation is handled using `Link` from `react-router-dom`.

> ⚠️ The app does not use `<a>` tags to avoid full page reloads.

## Project Requirements Met

- ✔ Uses `BrowserRouter`
- ✔ Uses `Routes` and `Route`
- ✔ Uses `Link` for navigation
- ✔ Functional components only
- ✔ No class components
- ✔ No page refresh during navigation

## Expected Behavior

When running the app:

- A navigation bar is displayed
- Users can switch pages instantly
- Each page shows different content
- Layout remains clean and simple

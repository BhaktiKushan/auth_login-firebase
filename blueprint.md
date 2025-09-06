# Project Blueprint

## Overview

This document outlines the project structure, features, and design of the React application.

## Current State

The application has a robust routing system with a Material-UI navigation bar, a protected dashboard, and pages for Home, Login, Register, User, and Not Found. The application has been refactored for better organization and maintainability. Firebase is integrated for user authentication, and the UI is designed with Material-UI components.

## Implemented Features

*   **Initial Setup:**
    *   Vite-based React project.
    *   Default boilerplate code removed.
*   **Routing:**
    *   `react-router-dom` installed.
    *   Centralized routing in `AppRouter.jsx`.
    *   Routes for `/`, `/login`, `/register`, `/dashboard`, `/user` and a `*` (Not Found) catch-all.
    *   `PrivateRoute` component to protect authenticated routes.
*   **UI Components:**
    *   A Material-UI navigation bar with conditional rendering for logged-in and logged-out states.
    *   A Material-UI login form with a link to the register page.
    *   A Material-UI register form with a link to the login page.
    *   A hero section on the Home page with a background image and custom font.
    *   A `Dashboard` page for authenticated users.
    *   A `User` page for authenticated users to view and update their details.
    *   A `NotFound` page for invalid routes.
    *   A `Footer` component.
*   **Dependencies:**
    *   `@mui/material`, `@emotion/react`, `@emotion/styled` installed.
    *   `firebase` installed.
*   **Theming:**
    *   A centralized theme in `theme.js`.
*   **Styling:**
    *   Custom font from Google Fonts.
    *   Custom styling for the hero section.
    *   `CssBaseline` for a consistent styling baseline.
*   **Backend:**
    *   Firebase initialized and configured for authentication.
*   **Authentication:**
    *   User registration with email and password.
    *   User login with email and password.
    *   User logout.
    *   Authentication state management with `onAuthStateChanged`.

## Planned Features

*   [ ] A visually appealing and responsive UI using Material-UI.

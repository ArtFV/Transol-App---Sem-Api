# AppManager - Professional Mobile App

## Overview
Professional React Native mobile app built with Expo and Expo Router. Features a complete authentication system, dashboard, and multiple navigation tabs. Frontend-only architecture prepared for future backend integration with Hostinger.

## Recent Changes
- Initial build: Login screen, Dashboard, Explore, Activity, Profile tabs
- Auth system with AuthContext and AsyncStorage persistence
- Protected routes (unauthenticated users see login)
- Notification and Settings screens accessible from header icons
- Centralized fake API service ready for backend swap

## Architecture
- **Frontend**: Expo + Expo Router (file-based routing)
- **State Management**: React Context (AuthContext), useState
- **Styling**: StyleSheet with Inter Google Font
- **API Layer**: `services/fakeApi.ts` (simulated) + `services/api.ts` (ready for real API)

### Key Directories
- `app/` - Screens and routing (file-based)
- `components/` - Reusable UI components
- `contexts/` - React Context providers (AuthContext)
- `services/` - API layer (fakeApi for dev, api.ts for production)
- `constants/` - Colors, config (API endpoints)
- `server/` - Express backend (landing page + future API)

### Backend Integration
- Edit `constants/config.ts` to set your Hostinger API URL
- Replace `fakeApi` calls with `api` calls from `services/api.ts`
- The `api.ts` service supports GET, POST, PUT, DELETE with JWT tokens

## User Preferences
- Portuguese (Brazilian) language for UI
- Professional, production-ready architecture
- Clean, modular, and scalable code

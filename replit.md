# SensorApp - IoT Monitoring Mobile App

## Overview
Professional React Native mobile app built with Expo and Expo Router for IoT sensor monitoring. Features a complete authentication system, dashboard with sensor data, charts, alarms, and sensor management. Frontend-only architecture prepared for future backend integration with Hostinger.

## Recent Changes
- Rebuilt UI to match sensor monitoring design with 4 tabs: Home, Registros, Alarme, Sensores
- Sensor cards with live values (temperature, humidity, pressure, wind)
- Temperature history timeline
- Chart view for temperature/humidity over time
- Alarm management with toggles
- Sensor list with Online/Offline status and search
- Settings screen with Perfil, Empresas, Registros, Modo Escuro
- Profile editing screen
- Notifications screen

## Architecture
- **Frontend**: Expo + Expo Router (file-based routing)
- **State Management**: React Context (AuthContext), useState, AsyncStorage
- **Styling**: StyleSheet with Inter Google Font
- **API Layer**: `services/fakeApi.ts` (simulated) + `services/api.ts` (ready for real API)

### Key Directories
- `app/` - Screens and routing (file-based)
  - `app/(tabs)/` - Tab screens: index (Home), registros, alarme, sensores
  - `app/login.tsx` - Login screen
  - `app/notifications.tsx` - Notifications
  - `app/settings.tsx` - Settings (Configuracoes)
  - `app/profile.tsx` - Profile editing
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
- IoT sensor monitoring theme

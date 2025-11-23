# Clerk Expo Repro

This is a minimal reproduction repository demonstrating an issue with Clerk authentication in an Expo app with Convex integration.

## Structure

- `apps/move-in-ready-host/` - Main Expo app with Clerk + Convex
- `packages/backend/` - Convex backend with minimal schema

## Setup

1. Install dependencies:
```bash
pnpm install
```

2. Set up environment variables:
Create a `.env` file in `apps/move-in-ready-host/` with:
```
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
EXPO_PUBLIC_CONVEX_URL=your_convex_url
```

3. Run the app:
```bash
cd apps/move-in-ready-host
pnpm start
```

## Issue Description

This shows the invalid url error. 

## Stack

- Expo Router
- Clerk Authentication
- Convex Database
- NativeWind (TailwindCSS)

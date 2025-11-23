# Clerk Expo Demo App

A minimal Expo app demonstrating Clerk authentication with Convex integration.

## Features

- Clerk OAuth authentication (Google)
- Convex real-time database
- Tab navigation
- Dark mode support

## Getting Started

1. Install dependencies (from repo root):
```bash
pnpm install
```

2. Create a `.env` file:
```
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
EXPO_PUBLIC_CONVEX_URL=your_convex_url
```

3. Start the app:
```bash
pnpm start
```

## Structure

- `app/(auth)/` - Authentication screens
- `app/(tabs)/` - Main app screens with tab navigation
- `app/_layout.tsx` - Root layout with Clerk and Convex providers

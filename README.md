# TextileTrade App

This is a production-grade React Native application built with **Expo**, **TypeScript**, **NativeWind (Tailwind CSS)**, and **Redux Toolkit**. It is designed to be a scalable, enterprise-level frontend for the TextileTrade platform, replicating the precise UI specifications provided.

## 📱 Features

- **Authentication Module**:
  - **Glassmorphism Login UI**: Exact replica of the design with responsive backgrounds and blur effects.
  - **Phone Number Authentication**: Simplified login flow using phone number and OTP.
  - **OTP Verification**: Clean, minimalist 6-digit input interface.
  - **Role Selection**: Integrated Buyer/Seller dropdown.

- **Buyer Interface**:
  - **Dashboard**: Order history and status tracking.
  - **Marketplace**: Product browsing (Architecture ready).
  - **Profile Management**: User settings and preferences.

## 🏗️ Enterprise Architecture

The project follows a **Feature-First** architecture to ensure scalability and maintainability.

```
src/
  ├── assets/             # Static assets (images, fonts)
  ├── components/         # Atomic UI components (Button, Input, etc.)
  ├── config/             # App-wide configuration (Env vars, Constants)
  ├── features/           # Domain-specific logic (Slices, Thunks)
  │   ├── auth/           # Authentication state & logic
  │   ├── cart/           # Shopping cart logic
  │   └── orders/         # Order management logic
  ├── hooks/              # Custom React hooks
  ├── navigation/         # Navigation stacks (Root, Auth, Main)
  ├── screens/            # Route components
  │   ├── auth/           # Login, OTP, Landing
  │   └── buyer/          # Home, Profile, Orders
  ├── services/           # API integration layer
  ├── store/              # Redux store configuration
  ├── theme/              # Design system (Colors, Fonts)
  └── utils/              # Helper functions & formatters
```

## 🚀 Getting Started

### Prerequisites
- Node.js (LTS)
- npm or yarn
- Expo CLI

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd textile-trade-app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the application**:
    ```bash
    npx expo start
    ```

## 🔌 Backend Integration Strategy (Java + Supabase)

This frontend is designed to consume a **Java (Spring Boot/Microservices)** backend backed by **Supabase (PostgreSQL)**.

### Authentication Flow
1.  **Phone Auth**: The app uses Supabase Auth for handling Phone/OTP exchanges.
2.  **Token Management**: Upon verification, Supabase returns a JWT.
3.  **Backend Requests**: This JWT is passed in the `Authorization` header (Bearer Token) to the Java backend.
4.  **Validation**: The Java backend verifies the JWT against Supabase's public key or introspection endpoint.

### Recommended API Service Structure (`src/services/`)

To implement this integration, update `src/services/api.ts` to use a singleton pattern for HTTP requests.

```typescript
// src/services/api.ts
import axios from 'axios';
import { supabase } from './supabase';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL, // e.g., https://api.textiletrade.com/v1
});

// Request Interceptor to inject Supabase JWT
api.interceptors.request.use(async (config) => {
  const { data } = await supabase.auth.getSession();
  if (data.session?.access_token) {
    config.headers.Authorization = `Bearer ${data.session.access_token}`;
  }
  return config;
});

export const OrderService = {
  getOrders: () => api.get('/orders'),
  createOrder: (order: any) => api.post('/orders', order),
};
```

### Supabase Setup
Create `src/services/supabase.ts`:
```typescript
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!
);
```

## 🎨 UI Customization

The application uses **NativeWind** for styling, allowing standard Tailwind CSS classes.
- **Theme Config**: Colors and fonts are defined in `tailwind.config.js`.
- **Custom Fonts**: The app uses 'Manrope' (configured in `src/hooks/useCachedResources` if needed, or system fallback).

## 🧪 Testing & Verification

- **Unit Tests**: Jest & React Native Testing Library.
- **E2E Verification**: Playwright scripts (located in `verification/` for local checks).

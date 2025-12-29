# TextileTrade App

This is a React Native application built with Expo, TypeScript, NativeWind (Tailwind CSS), and Redux Toolkit.
It replicates the UI of the TextileTrade platform (Buyer Side) as per the provided designs.

## Features

- **Auth Flow**:
    - Landing Page
    - Phone Number Login (Mocked)
    - OTP Verification (Mocked)
    - Forgot Password Screen
- **Buyer Side**:
    - **Home**: View Order History
    - **Cart**: View and manage cart items
    - **Profile**: View user profile and order overview
    - **Notifications**: View system notifications
    - **Orders**: Same as Home (Order History)

## Project Structure

```
src/
  ├── assets/          # Images and fonts
  ├── components/      # Reusable UI components (Button, Input)
  ├── features/        # Feature specific logic (optional)
  ├── navigation/      # Navigation configurations (Auth, Main, Root)
  ├── screens/         # Screen components
  │   ├── auth/        # Auth screens (Landing, Login, Otp, ForgotPassword)
  │   └── buyer/       # Buyer screens (Home, Cart, Profile, etc.)
  ├── services/        # API services (Mocked currently)
  ├── store/           # Redux store and slices (auth, cart, orders)
  └── utils/           # Helper functions
App.tsx                # Entry point
babel.config.js        # Babel configuration
tailwind.config.js     # Tailwind configuration
package.json           # Dependencies
```

## How to Run

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Start the App**:
    ```bash
    npx expo start
    ```
    - Press `a` for Android Emulator
    - Press `i` for iOS Simulator
    - Press `w` for Web (Note: Some styles might need adjustments for web)

## Supabase Integration (Future)

Currently, the app uses a mock API service located in `src/services/api.ts`.
To switch to a real Supabase backend:

1.  Install Supabase client:
    ```bash
    npm install @supabase/supabase-js
    ```

2.  Initialize Supabase in a new file `src/services/supabase.ts`:
    ```typescript
    import { createClient } from '@supabase/supabase-js';
    import 'react-native-url-polyfill/auto';

    const SUPABASE_URL = 'YOUR_SUPABASE_URL';
    const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

    export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    ```

3.  Update `src/services/api.ts` to use `supabase` client instead of returning mock data.
    - Example for `loginUser`:
      ```typescript
      import { supabase } from './supabase';

      export const loginUser = async (phone: string) => {
          const { error } = await supabase.auth.signInWithOtp({ phone });
          if (error) throw error;
          return { success: true };
      }
      ```
    - Example for `verifyOtp`:
      ```typescript
      export const verifyOtp = async (phone: string, token: string) => {
          const { data, error } = await supabase.auth.verifyOtp({ phone, token, type: 'sms' });
          if (error) throw error;
          return { success: true, user: data.user, token: data.session.access_token };
      }
      ```

## UI & Styling

The app uses `nativewind` which allows using Tailwind CSS classes in React Native.
Common components like `Button` and `Input` are located in `src/components/`.

## Login Flow

The login is currently mocked.
1. Enter any phone number (e.g., `1234567890`).
2. Click "Continue".
3. Wait for the mock OTP to be "sent".
4. Enter any 6-digit code (e.g., `123456`).
5. Click "Verify".
6. You will be logged in and redirected to the Home screen.

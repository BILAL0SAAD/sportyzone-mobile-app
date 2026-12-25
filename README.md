<div align="center">

# SportyZone

**Book a pitch, build a team, run a tournament.** A React Native app for sports facility booking, with a social layer for the people who play on them.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white)

</div>

<br/>

<div align="center">

| Welcome | Sign up | Sign in |
| :-: | :-: | :-: |
| <img src="screenshots/welcome.png" width="230"/> | <img src="screenshots/signup.png" width="230"/> | <img src="screenshots/login.png" width="230"/> |

| Home | Stadium detail | Booking |
| :-: | :-: | :-: |
| <img src="screenshots/home.png" width="230"/> | <img src="screenshots/details.png" width="230"/> | <img src="screenshots/booking.png" width="230"/> |

| Lineup editor | Club profile |
| :-: | :-: |
| <img src="screenshots/lineup.png" width="340"/> | <img src="screenshots/club.png" width="340"/> |

</div>

<br/>

## Overview

Booking a pitch in most places still means phoning around. SportyZone puts the available slots, the price and the weather forecast in one screen, then handles the payment.

Around that sits the part that actually keeps people coming back: teams with editable lineups, a feed for finding players, follows between players and clubs, and tournaments.

Built as my Software Engineering graduation project at **Al-Sham Private University**. The backend is a separate service — **[sports-app-backend](https://github.com/BILAL0SAAD/sports-app-backend)**, 28 route modules and 30 models.

<br/>

## Features

### For players and teams

| | |
|---|---|
| **Authentication** | Email and password with JWT, plus Google sign-in |
| **Stadium discovery** | Browse clubs and fields with photos, ratings and amenities |
| **Search and filter** | By sport, location, availability and facilities |
| **Booking** | Live slot availability, with the weather forecast for the date |
| **Teams** | Create a team, edit the lineup with a drag-and-drop formation editor, track statistics and trophies |
| **Social** | Follow players, teams and clubs; friend requests; posts looking for players; challenge another team |
| **Profile** | Player statistics, positions and achievements |
| **Notifications** | Bookings, requests and team invitations, in-app and push |

### For club owners

Club profiles with photos, amenities and opening hours · accept or decline booking requests · manage several fields under one club · see booking and utilisation figures.

### Across the app

Tournaments and leagues · a post feed · ratings and reviews · English and Arabic.

<br/>

## Stack

| Layer | Choice |
|---|---|
| **Framework** | Expo 54 · React Native 0.81 · React 19 |
| **Language** | TypeScript |
| **Routing** | Expo Router, file-based with typed routes |
| **Auth** | Firebase Auth · Google Sign-In |
| **Data** | Supabase (PostgreSQL) · Firestore |
| **State** | Redux Toolkit · TanStack Query |
| **Styling** | NativeWind · Tailwind |
| **Payments** | Stripe |
| **Native** | notifications · location · contacts · image picker · haptics |
| **i18n** | i18next · expo-localization |

<br/>

## Project structure

```
├── app/                     Expo Router screens
│   ├── auth/                welcome · login · signup
│   │                        verify-email · forgot-password
│   ├── (tabs)/              home · fields · profile
│   │   └── profile/         edit-profile · friends
│   │       └── settings/    password · notifications
│   │                        payments · privacy · support
│   └── home/                search · notifications
├── components/              Shared UI
├── contexts/                React context providers
├── store/                   Redux Toolkit slices
├── hooks/                   Custom hooks
├── firebase/                Firebase client
├── supabase/                Supabase client
├── i18n/                    Translations
├── theme/                   Design tokens
├── types/                   Shared types
└── utils/                   Helpers
```

<br/>

## Running locally

**Prerequisites:** Node.js 20+, the Expo CLI, and an Android or iOS simulator (or Expo Go on a device).

```bash
git clone https://github.com/BILAL0SAAD/sportyzone-mobile-app.git
cd sportyzone-mobile-app
npm install
cp .env.example .env
```

Fill in `.env`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=

EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=

EXPO_PUBLIC_API_BASE_URL=http://your-backend-host:4000/api
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=
```

```bash
npx expo start     # then press a for Android, i for iOS
```

> **On keys** — only the publishable Stripe key belongs in a mobile client. The secret key stays on the backend, which creates the payment intent; the app never sees it. The Supabase anon key is safe to ship **provided Row Level Security is enabled** on every table.

<br/>

## Backend

The app talks to [sports-app-backend](https://github.com/BILAL0SAAD/sports-app-backend) over REST.

| Area | Endpoints |
|---|---|
| **Auth** | `POST /auth/register` · `POST /auth/login` · `POST /auth/reset-password` |
| **Players** | `GET /player` · `PUT /player` |
| **Clubs** | `GET /clubs` · `GET /clubs/:id` |
| **Bookings** | `POST /bookings` · `GET /bookings/user` |
| **Posts** | `GET /posts/recommended` · `POST /posts` |

Authentication is JWT: the server returns a token on login, it's kept in AsyncStorage, and an Axios interceptor attaches it to every subsequent request.

<br/>

## Roadmap

**Done** — authentication · stadium browsing and booking · teams and lineup editor · social feed · weather · payments

**Next** — live match tracking · in-app chat · referee booking · equipment rental · analytics for club owners

<br/>

## Licence

MIT. See [LICENSE](LICENSE).

<br/>

<div align="center">

**MHD Bilal Saad**

[belalsaad2001@gmail.com](mailto:belalsaad2001@gmail.com) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/belal-saad-9455a7321/) &nbsp;·&nbsp; [Portfolio](https://my-portfolio-seven-kappa-31.vercel.app)

</div>

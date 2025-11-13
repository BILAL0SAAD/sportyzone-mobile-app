# ⚽ SportyZone - Sports Stadium Booking Platform

<div align="center">
  
  ![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
  ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
  ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
  
  **A comprehensive mobile application for booking sports stadiums with real-time availability, team management, and secure payments**
  
 ![Home](screenshots/home.png) |  [Features](#-features) • [Screenshots](#-screenshots) • [Installation](#-installation) • [Tech Stack](#-tech-stack) • [API](#-backend-api)

</div>

---

## 📋 Overview

SportyZone is a feature-rich mobile application that revolutionizes the way sports enthusiasts book and manage stadium reservations. Built with React Native and Expo, the app provides a seamless experience for players, teams, and stadium owners to connect and organize sporting events.

### 🎯 Key Highlights

- **Smart Booking System** - Real-time stadium availability with weather integration
- **Team Management** - Create teams, manage lineups, and organize matches
- **Social Features** - Connect with players, follow clubs, and join tournaments
- **Multi-Sport Support** - Football, Basketball, Tennis, and more
- **Secure Payments** - Integrated Stripe payment gateway
- **Advanced Filtering** - Find perfect stadiums based on sport, location, and amenities

---

## ✨ Features

### 🏟️ For Players & Teams

- **User Authentication** - Secure login and registration with JWT tokens
- **Stadium Discovery** - Browse stadiums with detailed information, ratings, and photos
- **Advanced Search** - Filter by sport, location, availability, and amenities
- **Real-Time Booking** - Check availability and book stadiums instantly
- **Weather Integration** - View weather conditions for booking dates
- **Team Management**
  - Create and manage teams with custom lineups
  - Visual formation editor with drag-and-drop player positioning
  - Team statistics and trophy collections
- **Social Networking**
  - Follow players, teams, and clubs
  - Send and receive friend requests
  - Create posts looking for players or teams
  - Challenge other teams to matches
- **Profile Management** - Comprehensive player profiles with statistics and achievements
- **Notifications** - Real-time updates for bookings, requests, and team invitations

### 🏢 For Stadium Owners

- **Club Profiles** - Showcase stadiums with photos, amenities, and operating hours
- **Booking Management** - Accept or decline booking requests
- **Analytics Dashboard** - Track bookings and stadium utilization
- **Multiple Fields** - Manage multiple fields within a single club
- **Amenities Listing** - Highlight facilities (WiFi, Parking, Gym, etc.)

### 🎮 Additional Features

- **Tournament System** - Create and join tournaments
- **League Management** - Organize and participate in leagues
- **Post Feed** - Share updates, find players, and announce matches
- **In-App Messaging** - Communicate with other users
- **Rating System** - Rate stadiums and view community feedback
- **Multi-Language Support** - Localized experience

---

## 📱 Screenshots

<div align="center">

### Authentication & Onboarding

|           Welcome Screen            |              Sign Up              |              Login              |
| :---------------------------------: | :-------------------------------: | :-----------------------------: |
| ![Welcome](screenshots/welcome.png) | ![Signup](screenshots/signup.png) | ![Login](screenshots/login.png) |

### Home & Discovery

|           Home Feed           |           Stadium Details           |            Booking Modal            |
| :---------------------------: | :---------------------------------: | :---------------------------------: |
| ![Home](screenshots/home.png) | ![Details](screenshots/details.png) | ![Booking](screenshots/booking.png) |

### Team Management

|        Team Lineup Editor         |         Club Profile          |
| :-------------------------------: | :---------------------------: |
| ![Lineup](screenshots/lineup.png) | ![Club](screenshots/club.png) |

</div>

> **Note:** Add your screenshots to a `screenshots` folder in the repository

---

## 🚀 Installation

### Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Git](https://git-scm.com/)

### Setup Instructions

1. **Clone the repository**

```bash
git clone https://github.com/BILAL0SAAD/sportyzone-mobile-app.git
cd sportyzone-mobile-app
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Configure Environment Variables**

Create a `.env` file in the root directory:

```env
# Supabase Configuration
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe Payment Gateway
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key

# Backend API
API_BASE_URL=http://your-backend-url:4000/api
```

4. **Update API Configuration**

Edit `utils/axios.js` and update the `baseURL` to your backend server:

```javascript
baseURL: "http://YOUR_LOCAL_IP:4000/api";
```

5. **Start the development server**

```bash
npx expo start
```

6. **Run on device/emulator**

- **iOS Simulator:** Press `i`
- **Android Emulator:** Press `a`
- **Physical Device:** Scan QR code with Expo Go app

---

## 🛠️ Tech Stack

### Frontend

- **Framework:** React Native with Expo
- **Navigation:** React Navigation 6
- **State Management:** React Context API
- **HTTP Client:** Axios
- **UI Components:** React Native Paper, React Native Elements
- **Notifications:** Expo Notifications
- **Storage:** AsyncStorage
- **Maps:** React Native Maps
- **Icons:** React Native Vector Icons, Ionicons

### Backend & Services

- **Authentication:** JWT Tokens
- **Database:** Supabase (PostgreSQL)
- **Payments:** Stripe API
- **Push Notifications:** Expo Push Notifications
- **Weather API:** OpenWeatherMap

---

## 📂 Project Structure

```
sportyzone-mobile-app/
├── assets/                  # Images, fonts, and static assets
├── auth/                    # Authentication context and logic
│   └── AuthContext.js
├── components/              # Reusable UI components
│   ├── Button.js
│   ├── Post.js
│   ├── SearchBar.js
│   ├── Filters.js
│   └── NotificationsIcon.js
├── constants/               # Constants and configuration
│   └── colors.js
├── data/                    # Dummy data and mock data
│   └── dummyData.js
├── navigation/              # Navigation configuration
│   └── StackNavigator.js
├── screens/                 # Application screens
│   ├── HomeScreen.js
│   ├── Login.js
│   ├── Signup.js
│   ├── ProfileScreen.js
│   └── ...
├── utils/                   # Utility functions
│   └── axios.js            # API configuration
├── .env                     # Environment variables (not tracked)
├── .gitignore
├── App.js                   # Root component
├── app.json                 # Expo configuration
├── package.json
└── README.md
```

---

## 🔧 Configuration

### Backend API

The app requires a backend server running. Update the API base URL in `utils/axios.js`:

```javascript
const axiosInstance = axios.create({
  baseURL: "http://YOUR_IP_ADDRESS:4000/api",
});
```

### Authentication Flow

The app uses JWT token-based authentication:

1. User logs in with email/password
2. Server returns JWT token
3. Token stored in AsyncStorage
4. Token included in all subsequent API requests via Axios interceptor

---

## 🌐 Backend API

The mobile app connects to a Node.js/Express backend with the following endpoints:

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/reset-password` - Password reset

### Players

- `GET /api/player` - Get current player profile
- `PUT /api/player` - Update player profile

### Posts

- `GET /api/posts/recommended` - Get recommended posts
- `POST /api/posts` - Create new post

### Clubs & Stadiums

- `GET /api/clubs` - Get all clubs
- `GET /api/clubs/:id` - Get club details

### Bookings

- `POST /api/bookings` - Create booking request
- `GET /api/bookings/user` - Get user bookings

> **Note:** Backend repository link: [Add your backend repo URL here]

---

## 📝 Usage Examples

### Creating a Booking

```javascript
// Example: Book a stadium
const bookStadium = async (clubId, date, time, sport) => {
  try {
    const response = await axiosInstance.post("/bookings", {
      club_id: clubId,
      booking_date: date,
      booking_time: time,
      sport: sport,
      level: "Excellent",
    });
    console.log("Booking created:", response.data);
  } catch (error) {
    console.error("Booking failed:", error);
  }
};
```

### Managing Team Lineup

```javascript
// Example: Update team lineup
const updateLineup = async (teamId, lineup) => {
  try {
    const response = await axiosInstance.put(`/teams/${teamId}/lineup`, {
      lineup: lineup,
    });
    console.log("Lineup updated:", response.data);
  } catch (error) {
    console.error("Update failed:", error);
  }
};
```

---

## 🚧 Development Roadmap

### Current Features ✅

- [x] User authentication and authorization
- [x] Stadium browsing and booking
- [x] Team management with lineup editor
- [x] Social feed and posts
- [x] Weather integration
- [x] Payment processing

### Upcoming Features 🔜

- [ ] Live match tracking
- [ ] Video sharing and highlights
- [ ] Advanced analytics dashboard
- [ ] In-app chat system
- [ ] Multi-currency support
- [ ] Referee booking
- [ ] Equipment rental integration

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Developer

**Bilal Saad**

- GitHub: [@BILAL0SAAD](https://github.com/BILAL0SAAD)
- LinkedIn: [Belal Saad](https://www.linkedin.com/in/belal-saad-9455a7321/)
- Email: belalsaad2001@gmail.com
- Portfolio: [My Portfolio](https://my-portfolio-seven-kappa-31.vercel.app)

---

## 🙏 Acknowledgments

- Built as part of Software Engineering graduation project at Al-Sham Private University
- Inspired by the need to simplify sports facility bookings
- Special thanks to the open-source community

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Made with ❤️ and React Native**

</div>

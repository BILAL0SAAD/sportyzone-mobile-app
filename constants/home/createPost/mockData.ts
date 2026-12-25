// constants/createPost/mockData.ts
import { Booking } from "../../../components/home/CreatePost/types";

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: "1",
    venueName: "City Sports Complex",
    date: "2025-05-27",
    time: "18:00",
    sport: "football",
    duration: "90 min",
    price: 25,
  },
  {
    id: "2",
    venueName: "Downtown Basketball Court",
    date: "2025-05-28",
    time: "19:30",
    sport: "basketball",
    duration: "60 min",
    price: 20,
  },
  {
    id: "3",
    venueName: "Tennis Club Elite",
    date: "2025-05-29",
    time: "16:00",
    sport: "tennis",
    duration: "60 min",
    price: 30,
  },
];

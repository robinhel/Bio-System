import type Route from './interfaces/Route.ts';
import { createElement } from 'react';


// page components

import NotFoundPage from './pages/NotFoundPage.tsx';
import startPage from './pages/StartPage.tsx';
import AboutUsPage from './pages/AboutUsPage.tsx';
import BookingPage from './pages/BookingPage.tsx';
import MovieDetails from './pages/MovieDetails.tsx';
import LoginPage from './pages/Login.tsx';
import RegisterPage from './pages/Register.tsx';
import CancelBookingPage from './pages/CancelBooking.tsx';
import BookingConfirmation from './pages/BookingConfirmation.tsx';
import ContactPage from './pages/contact.tsx';
import profile from './pages/Profile.tsx';
import Snacks from './pages/Snacks.tsx';
import AiChatPage from './pages/AiChatPage.tsx';



export default [
  ContactPage,
  startPage,
  MovieDetails,
  AboutUsPage,
  NotFoundPage,
  BookingPage,
  LoginPage,
  RegisterPage,
  CancelBookingPage,
  BookingConfirmation,
  profile,
  Snacks,
  AiChatPage
]
  // map the route property of each page component to a Route
  .map(x => (({ element: createElement(x), ...x.route }) as Route))
  // sort by index (and if an item has no index, sort as index 0)
  .sort((a, b) => (a.index || 0) - (b.index || 0));
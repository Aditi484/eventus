const express = require('express');

const router = express.Router();

const {
    protect,
    admin
} = require('../middleware/auth');

const {
    bookEvent,
    sendBookingOTP,
    getMyBookings,
    confirmBooking,
    cancelBooking,
    getAllBookings
} = require('../controllers/bookingController');


// CREATE BOOKING
router.post(
    '/',
    protect,
    bookEvent
);

// SEND OTP
router.post(
    '/send-otp',
    protect,
    sendBookingOTP
);

// GET LOGGED-IN USER BOOKINGS
router.get(
    '/my',
    protect,
    getMyBookings
);

// GET ALL BOOKINGS (ADMIN)
router.get(
    '/',
    protect,
    admin,
    getAllBookings
);


router.put(
    '/:id/confirm',
    protect,
    admin,
    confirmBooking
);

// CANCEL BOOKING
router.delete(
    '/:id',
    protect,
    cancelBooking
);

module.exports = router;
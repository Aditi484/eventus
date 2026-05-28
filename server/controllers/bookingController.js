const Booking = require('../models/Booking');
const Event = require('../models/Event');
const OTP = require('../models/OTP');

const {
    sendOTPEmail,
    sendBookingEmail
} = require('../utils/emails');

const generateOtp = () => {

    return Math.floor(
        100000 + Math.random() * 900000
    ).toString();

};

// SEND BOOKING OTP
exports.sendBookingOTP = async (req, res) => {

    try {

        const otp = generateOtp();

        await OTP.findOneAndDelete({
            email: req.user.email,
            action: 'event_booking'
        });

        await OTP.create({
            email: req.user.email,
            otp,
            action: 'event_booking'
        });

        await sendOTPEmail(
            req.user.email,
            otp,
            'event_booking'
        );

        res.json({
            message: 'OTP sent successfully'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: error.message
        });

    }

};

// CREATE BOOKING
exports.bookEvent = async (req, res) => {

    const { eventId, otp } = req.body;

    try {

        // CHECK OTP

        const otpRecord = await OTP.findOne({
            email: req.user.email,
            otp,
            action: 'event_booking'
        });

        if (!otpRecord) {

            return res.status(400).json({
                error: 'Invalid or expired OTP'
            });

        }

        // FIND EVENT

        const event = await Event.findById(eventId);

        if (!event) {

            return res.status(404).json({
                error: 'Event not found'
            });

        }

        // CHECK SEATS

        if (event.availableSeats <= 0) {

            return res.status(400).json({
                error: 'No seats available'
            });

        }

        // CHECK DUPLICATE BOOKING

        const existingBooking = await Booking.findOne({
            userId: req.user._id,
            eventId
        });

        if (existingBooking) {

            return res.status(400).json({
                error: 'You already booked this event'
            });

        }

        // CREATE BOOKING

        const booking = await Booking.create({

            userId: req.user._id,

            eventId,

            status: 'pending',

            paymentStatus: 'not_paid',

            amount: event.ticketPrice

        });

        // DELETE USED OTP

        await OTP.deleteMany({
            email: req.user.email,
            action: 'event_booking'
        });

        res.status(201).json({
            message: 'Booking created successfully',
            booking
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: error.message
        });

    }

};

// CONFIRM BOOKING
exports.confirmBooking = async (req, res) => {

    try {

        const { paymentStatus } = req.body;

        if (
            !['paid', 'not_paid']
                .includes(paymentStatus)
        ) {

            return res.status(400).json({
                error: 'Invalid payment status'
            });

        }

        const booking = await Booking.findById(
            req.params.id
        ).populate('eventId');

        if (!booking) {

            return res.status(404).json({
                error: 'Booking not found'
            });

        }

        if (booking.status === 'confirmed') {

            return res.status(400).json({
                error: 'Booking already confirmed'
            });

        }

        const event = await Event.findById(
            booking.eventId._id
        );

        if (!event) {

            return res.status(404).json({
                error: 'Event not found'
            });

        }

        // CHECK SEATS

        if (event.availableSeats <= 0) {

            return res.status(400).json({
                error: 'No seats available'
            });

        }

        // UPDATE BOOKING

        booking.status = 'confirmed';

        booking.paymentStatus = paymentStatus;

        await booking.save();

        // REDUCE AVAILABLE SEATS

        event.availableSeats -= 1;

        await event.save();

        // SEND EMAIL

     const populatedBooking =
     await Booking.findById(booking._id).populate('userId');

    await sendBookingEmail(
    populatedBooking.userId.email,
    populatedBooking.userId.name,
    event.title
     );

        res.json({
            message: 'Booking confirmed successfully'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: error.message
        });

    }

};

// CANCEL BOOKING
exports.cancelBooking = async (req, res) => {

    try {

        const booking = await Booking.findById(
            req.params.id
        ).populate('eventId');

        if (!booking) {

            return res.status(404).json({
                error: 'Booking not found'
            });

        }

        // CHECK AUTHORIZATION

        if (
            booking.userId.toString() !==
            req.user._id.toString()
        ) {

            return res.status(403).json({
                error: 'Unauthorized'
            });

        }

        // RETURN SEAT IF CONFIRMED

        if (booking.status === 'confirmed') {

            const event = await Event.findById(
                booking.eventId._id
            );

            if (event) {

                event.availableSeats += 1;

                await event.save();

            }

        }

        await booking.deleteOne();

        res.json({
            message: 'Booking cancelled successfully'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: error.message
        });

    }

};

// GET MY BOOKINGS
exports.getMyBookings = async (req, res) => {

    try {

        const bookings = await Booking.find({
            userId: req.user._id
        }).populate('eventId');

        res.json(bookings);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: error.message
        });

    }

};
exports.getAllBookings = async (req, res) => {

    try {

        const bookings = await Booking.find()
            .populate('userId', 'name email')
            .populate('eventId');

        res.json(bookings);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};


const Event = require('../models/Event');

// Create Event
exports.createEvent = async (req, res) => {

    const {
        title,
        description,
        date,
        location,
        category,
        totalSeats,
        ticketPrice,
        imageUrl
    } = req.body;

    try {

        const event = await Event.create({

            title,
            description,
            date,
            location,
            category,

            totalSeats,

            availableSeats: totalSeats,

            ticketPrice,

            imageUrl,

            createdBy: req.user._id

        });

        res.status(201).json(event);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

// Get All Events
exports.getAllEvents = async (req, res) => {

    try {

        const events = await Event.find()
            .populate('createdBy', 'name email');

        res.json(events);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

// Get Event By ID
exports.getEventById = async (req, res) => {

    try {

        const event = await Event.findById(req.params.id)
            .populate('createdBy', 'name email');

        if (!event) {

            return res.status(404).json({
                error: 'Event not found'
            });

        }

        res.json(event);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

// Update Event
exports.updateEvent = async (req, res) => {

    const {
        title,
        description,
        date,
        location,
        category,
        totalSeats,
        ticketPrice,
        imageUrl
    } = req.body;

    try {

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description,
                date,
                location,
                category,
                totalSeats,
                ticketPrice,
                imageUrl
            },
            { new: true }
        );

        if (!event) {

            return res.status(404).json({
                error: 'Event not found'
            });

        }

        res.json(event);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

// Delete Event
exports.deleteEvent = async (req, res) => {

    try {

        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {

            return res.status(404).json({
                error: 'Event not found'
            });

        }

        res.json({
            message: 'Event deleted successfully'
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};
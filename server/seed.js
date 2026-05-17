const mongoose = require('mongoose');

const dotenv = require('dotenv');

const bcrypt = require('bcryptjs');

const User = require('./models/user');

const Event = require('./models/Event');

const Booking = require('./models/Booking');

dotenv.config();

const users = [

    {
        name: 'Admin User',
        email: 'admin@eventora.com',
        password: 'password123',
        role: 'admin'
    },

    {
        name: 'Demo User',
        email: 'user@eventora.com',
        password: 'password123',
        role: 'user'
    },

    {
        name: 'Alice Smith',
        email: 'alice@eventora.com',
        password: 'password123',
        role: 'user'
    },

    {
        name: 'Bob Johnson',
        email: 'bob@eventora.com',
        password: 'password123',
        role: 'user'
    },

    {
        name: 'Charlie Dave',
        email: 'charlie@eventora.com',
        password: 'password123',
        role: 'user'
    }

];

const events = [

    {
        title: 'React & Node.js Developer Retreat',

        description:
            'Join us for a 3-day deep dive into modern full-stack web development.',

        date:
            new Date(
                Date.now() +
                10 * 24 * 60 * 60 * 1000
            ),

        location:
            'Silicon Valley Innovation Center',

        category:
            'Technology',

        totalSeats:
            200,

        ticketPrice:
            0,

        imageUrl:
            'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800'
    },

    {
        title: 'Neon Nights EDM Festival',

        description:
            'Experience an unforgettable night of EDM and dazzling light shows.',

        date:
            new Date(
                Date.now() +
                20 * 24 * 60 * 60 * 1000
            ),

        location:
            'Grand Arena, New York',

        category:
            'Music',

        totalSeats:
            500,

        ticketPrice:
            1500,

        imageUrl:
            'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800'
    },

    {
        title: 'Global Leaders Business Summit',

        description:
            'A premium gathering of CEOs, founders, and investors.',

        date:
            new Date(
                Date.now() +
                15 * 24 * 60 * 60 * 1000
            ),

        location:
            'The Ritz-Carlton, London',

        category:
            'Business',

        totalSeats:
            150,

        ticketPrice:
            5000,

        imageUrl:
            'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800'
    },

    {
        title: 'Modern Art Expo 2026',

        description:
            'Discover breathtaking contemporary and modern art.',

        date:
            new Date(
                Date.now() +
                5 * 24 * 60 * 60 * 1000
            ),

        location:
            'Downtown Art Museum',

        category:
            'Art',

        totalSeats:
            300,

        ticketPrice:
            200,

        imageUrl:
            'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&q=80&w=800'
    }

];

const seedDatabase = async () => {

    try {

        await mongoose.connect(
            process.env.MONGODB_URI
        );

        console.log(
            '\n✅ MongoDB connected'
        );

        await User.deleteMany();

        await Event.deleteMany();

        await Booking.deleteMany();

        console.log(
            '🗑️ Existing data removed'
        );

        const salt =
            await bcrypt.genSalt(10);

        const hashedUsers =
            users.map((u) => ({

                ...u,

                password:
                    bcrypt.hashSync(
                        u.password,
                        salt
                    ),

                isVerified:
                    true

            }));

        const createdUsers =
            await User.insertMany(
                hashedUsers
            );

        console.log(
            `👤 ${createdUsers.length} users created`
        );

        const adminUser =
            createdUsers.find(
                (u) =>
                    u.role === 'admin'
            );

        const normalUsers =
            createdUsers.filter(
                (u) =>
                    u.role === 'user'
            );

        const eventsWithAdmin =
            events.map((e) => ({

                ...e,

                availableSeats:
                    e.totalSeats,

                createdBy:
                    adminUser._id

            }));

        const createdEvents =
            await Event.insertMany(
                eventsWithAdmin
            );

        console.log(
            ` ${createdEvents.length} events created`
        );

        const bookingsData = [];

        for (const event of createdEvents) {

            const randomUsers =
                [...normalUsers]
                    .sort(
                        () =>
                            0.5 - Math.random()
                    )
                    .slice(0, 3);

            for (const user of randomUsers) {

                bookingsData.push({

                    userId:
                        user._id,

                    eventId:
                        event._id,

                    status:
                        'confirmed',

                    paymentStatus:
                        event.ticketPrice > 0
                            ? 'paid'
                            : 'paid',

                    amount:
                        event.ticketPrice

                });

                event.availableSeats -= 1;

                await event.save();

            }

        }

        await Booking.insertMany(
            bookingsData
        );

        console.log(
            `🎫 ${bookingsData.length} bookings created`
        );

        console.log(
            '\n Database seeded successfully!'
        );

        console.log(
            '----------------------------------'
        );

        console.log(
            'Admin Email: admin@eventora.com'
        );

        console.log(
            'User Email: user@eventora.com'
        );

        console.log(
            'Password: password123'
        );

        console.log(
            '----------------------------------'
        );

        process.exit();

    } catch (error) {

        console.error(
            ' Seeding error:',
            error
        );

        process.exit(1);

    }

};

seedDatabase();
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {

    const { user } = useContext(AuthContext);

    const navigate = useNavigate();

    const [events, setEvents] = useState([]);

    const [bookings, setBookings] = useState([]);

    const [loading, setLoading] = useState(true);

    const [showEventForm, setShowEventForm] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        category: '',
        totalSeats: '',
        ticketPrice: '',
        imageUrl: ''
    });

    useEffect(() => {

        if (!user || user.role !== 'admin') {

            navigate('/login');

            return;

        }

        fetchData();

    }, [user, navigate]);

    const fetchData = async () => {

        try {

            const [eventsRes, bookingsRes] = await Promise.all([
                api.get('/events'),
                api.get('/bookings')
            ]);

            setEvents(eventsRes.data);

            setBookings(bookingsRes.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const handleCreateEvent = async (e) => {

        e.preventDefault();

        try {

            await api.post('/events', formData);

            setShowEventForm(false);

            setFormData({
                title: '',
                description: '',
                date: '',
                location: '',
                category: '',
                totalSeats: '',
                ticketPrice: '',
                imageUrl: ''
            });

            fetchData();

            alert('Event created successfully');

        } catch (error) {

            alert(
                error.response?.data?.error ||
                'Error creating event'
            );

        }

    };

    const handleDeleteEvent = async (id) => {

        if (
            window.confirm(
                'Are you sure you want to delete this event?'
            )
        ) {

            try {

                await api.delete(`/events/${id}`);

                fetchData();

            } catch (error) {

                alert('Error deleting event');

            }

        }

    };

    const handleConfirmBooking = async (
        id,
        paymentStatus
    ) => {

        try {

            await api.put(
                `/bookings/${id}/confirm`,
                {
                    paymentStatus
                }
            );

            fetchData();

            alert('Booking confirmed');

        } catch (error) {

            alert(
                error.response?.data?.error ||
                'Error confirming booking'
            );

        }

    };

    const handleCancelBooking = async (id) => {

        if (
            window.confirm(
                'Cancel this booking request?'
            )
        ) {

            try {

                await api.delete(`/bookings/${id}`);

                fetchData();

                alert('Booking cancelled');

            } catch (error) {

                alert(
                    error.response?.data?.error ||
                    'Error cancelling booking'
                );

            }

        }

    };

    if (loading) {

        return (
            <div className="text-center py-20 text-xl font-semibold text-black">
                Loading admin panel...
            </div>
        );

    }

    return (

        <div className="max-w-7xl mx-auto px-4 py-6">

            {/* HEADER */}

            <div className="bg-black text-white rounded-2xl p-6 sm:p-8 mb-8 shadow-lg flex flex-col md:flex-row justify-between items-center gap-6">

                <div>

                    <h1 className="text-3xl font-extrabold mb-2">
                        Admin Dashboard
                    </h1>

                    <p className="text-gray-300">
                        Manage events and booking requests
                    </p>

                </div>

                <button
                    onClick={() =>
                        setShowEventForm(!showEventForm)
                    }
                    className="bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-200 transition"
                >

                    {showEventForm
                        ? 'Cancel Creation'
                        : '+ Create New Event'}

                </button>

            </div>

            {/* CREATE EVENT FORM */}

            {showEventForm && (

                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 mb-8">

                    <h2 className="text-2xl font-bold mb-6 text-black">
                        Create New Event
                    </h2>

                    <form
                        onSubmit={handleCreateEvent}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >

                        <input
                            required
                            type="text"
                            placeholder="Event Title"
                            className="border border-gray-300 px-4 py-3 rounded-lg text-black bg-white"
                            value={formData.title}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    title: e.target.value
                                })
                            }
                        />

                        <input
                            required
                            type="text"
                            placeholder="Category"
                            className="border border-gray-300 px-4 py-3 rounded-lg text-black bg-white"
                            value={formData.category}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    category: e.target.value
                                })
                            }
                        />

                        <input
                            required
                            type="date"
                            className="border border-gray-300 px-4 py-3 rounded-lg text-black bg-white"
                            value={formData.date}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    date: e.target.value
                                })
                            }
                        />

                        <input
                            required
                            type="text"
                            placeholder="Location"
                            className="border border-gray-300 px-4 py-3 rounded-lg text-black bg-white"
                            value={formData.location}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    location: e.target.value
                                })
                            }
                        />

                        <input
                            required
                            type="number"
                            placeholder="Total Seats"
                            className="border border-gray-300 px-4 py-3 rounded-lg text-black bg-white"
                            value={formData.totalSeats}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    totalSeats: e.target.value
                                })
                            }
                        />

                        <input
                            required
                            type="number"
                            placeholder="Ticket Price"
                            className="border border-gray-300 px-4 py-3 rounded-lg text-black bg-white"
                            value={formData.ticketPrice}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    ticketPrice: e.target.value
                                })
                            }
                        />

                        <div className="md:col-span-2">

                            <input
                                type="text"
                                placeholder="Image URL"
                                className="w-full border border-gray-300 px-4 py-3 rounded-lg text-black bg-white"
                                value={formData.imageUrl}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        imageUrl: e.target.value
                                    })
                                }
                            />

                        </div>

                        <textarea
                            required
                            placeholder="Event Description"
                            className="border border-gray-300 px-4 py-3 rounded-lg md:col-span-2 h-32 text-black bg-white"
                            value={formData.description}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    description: e.target.value
                                })
                            }
                        />

                        <button
                            type="submit"
                            className="md:col-span-2 bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-900 transition"
                        >
                            Publish Event
                        </button>

                    </form>

                </div>

            )}

            {/* EVENTS */}

            <div className="mb-12">

                <h2 className="text-2xl font-bold mb-6 text-black">
                    All Events
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {events.map((event) => (

                        <div
                            key={event._id}
                            className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
                        >

                            <h3 className="text-xl font-bold text-black mb-2">
                                {event.title}
                            </h3>

                            <p className="text-gray-700 mb-2">
                                {event.location}
                            </p>

                            <p className="text-gray-700 mb-2">
                                {new Date(event.date)
                                    .toLocaleDateString()}
                            </p>

                            <p className="text-gray-700 mb-4">
                                Seats:
                                {' '}
                                {event.availableSeats}
                                /
                                {event.totalSeats}
                            </p>

                            <button
                                onClick={() =>
                                    handleDeleteEvent(event._id)
                                }
                                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                            >
                                Delete
                            </button>

                        </div>

                    ))}

                </div>

            </div>

            {/* BOOKING REQUESTS */}

            <div>

                <h2 className="text-2xl font-bold mb-6 text-black">
                    Booking Requests
                </h2>

                <div className="space-y-5">

                    {bookings.length === 0 && (

                        <div className="bg-white border border-gray-200 rounded-xl p-6 text-gray-500">
                            No booking requests yet.
                        </div>

                    )}

                    {bookings.map((booking) => (

                        <div
                            key={booking._id}
                            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
                        >

                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                                {/* LEFT SIDE */}

                                <div className="space-y-2">

                                    <h3 className="text-2xl font-bold text-black">

                                        {booking.eventId?.title || 'Event Deleted'}

                                    </h3>

                                    <p className="text-gray-700">

                                        <span className="font-semibold">
                                            User:
                                        </span>

                                        {' '}

                                        {booking.userId?.name}

                                    </p>

                                    <p className="text-gray-700">

                                        <span className="font-semibold">
                                            Email:
                                        </span>

                                        {' '}

                                        {booking.userId?.email}

                                    </p>

                                    <p className="text-gray-700">

                                        <span className="font-semibold">
                                            Event Date:
                                        </span>

                                        {' '}

                                        {
                                            booking.eventId?.date
                                                ? new Date(
                                                    booking.eventId.date
                                                ).toLocaleDateString()
                                                : 'N/A'
                                        }

                                    </p>

                                    <p className="text-gray-700">

                                        <span className="font-semibold">
                                            Amount:
                                        </span>

                                        {' '}

                                        {booking.amount === 0
                                            ? 'Free'
                                            : `₹${booking.amount}`
                                        }

                                    </p>

                                </div>

                                {/* RIGHT SIDE */}

                                <div className="flex flex-col items-start lg:items-end gap-3">

                                    <span
                                        className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                                            booking.status === 'confirmed'
                                                ? 'bg-green-100 text-green-700'
                                                : booking.status === 'cancelled'
                                                    ? 'bg-red-100 text-red-700'
                                                    : 'bg-yellow-100 text-yellow-700'
                                        }`}
                                    >

                                        {booking.status}

                                    </span>

                                    <span
                                        className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                                            booking.paymentStatus === 'paid'
                                                ? 'bg-blue-100 text-blue-700'
                                                : 'bg-gray-100 text-gray-700'
                                        }`}
                                    >

                                        {booking.paymentStatus?.replace('_', ' ')}

                                    </span>

                                    {booking.status !== 'confirmed' && (

                                        <div className="flex flex-wrap gap-3 pt-2">

                                            <button
                                                onClick={() =>
                                                    handleConfirmBooking(
                                                        booking._id,
                                                        'paid'
                                                    )
                                                }
                                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                                            >

                                                Approve Paid

                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleConfirmBooking(
                                                        booking._id,
                                                        'not_paid'
                                                    )
                                                }
                                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                                            >

                                                Approve Unpaid

                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleCancelBooking(
                                                        booking._id
                                                    )
                                                }
                                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                                            >

                                                Reject

                                            </button>

                                        </div>

                                    )}

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );

};

export default AdminDashboard;
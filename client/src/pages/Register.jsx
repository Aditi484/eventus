import React, { useState, useContext } from 'react';

import { AuthContext } from '../context/AuthContext';

import {
    useNavigate,
    Link
} from 'react-router-dom';

const Register = () => {

    const [name, setName] = useState('');

    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');

    const [otp, setOtp] = useState('');

    const [showOTP, setShowOTP] = useState(false);

    const [error, setError] = useState('');

    const [loading, setLoading] = useState(false);

    const {
        register,
        verifyOtp
    } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        console.log('Submit clicked');

        setLoading(true);

        setError('');

        try {

            if (!showOTP) {

                console.log(
                    'Calling register function'
                );

                await register(
                    name,
                    email,
                    password
                );

                console.log(
                    'Register success'
                );

                setShowOTP(true);

            } else {

                console.log(
                    'Calling verifyOtp function'
                );

                await verifyOtp(
                    email,
                    otp
                );

                console.log(
                    'OTP verification success'
                );

                navigate('/dashboard');

            }

        } catch (err) {

            console.log(
                'REGISTER ERROR:',
                err
            );

            setError(
                err.response?.data?.error ||
                err.message ||
                'Registration failed'
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div
            className="
                max-w-md
                mx-auto
                mt-16
                bg-white
                p-8
                rounded-xl
                shadow-lg
                border
                border-gray-100
            "
        >

            {/* HEADER */}

            <div className="text-center mb-8">

                <h2
                    className="
                        text-3xl
                        font-extrabold
                        text-gray-900
                        mb-2
                    "
                >
                    Create an Account
                </h2>

                <p className="text-gray-500">
                    Join Eventus today
                </p>

            </div>

            {/* ERROR */}

            {error && (

                <div
                    className="
                        bg-red-50
                        text-red-600
                        p-3
                        rounded-lg
                        mb-6
                        text-center
                        shadow-inner
                        border
                        border-red-100
                    "
                >
                    {error}
                </div>

            )}

            {/* FORM */}

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                {!showOTP ? (

                    <>

                        {/* NAME */}

                        <div>

                            <label
                                className="
                                    block
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                    mb-2
                                "
                            >
                                Full Name
                            </label>

                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                                className="
                                    w-full
                                    px-4
                                    py-3
                                    rounded-lg
                                    border
                                    border-gray-300
                                    bg-white
                                    text-gray-900
                                    placeholder-gray-400
                                    focus:ring-2
                                    focus:ring-purple-500
                                    focus:border-purple-500
                                    focus:outline-none
                                    transition
                                    shadow-sm
                                "
                            />

                        </div>

                        {/* EMAIL */}

                        <div>

                            <label
                                className="
                                    block
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                    mb-2
                                "
                            >
                                Email Address
                            </label>

                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                className="
                                    w-full
                                    px-4
                                    py-3
                                    rounded-lg
                                    border
                                    border-gray-300
                                    bg-white
                                    text-gray-900
                                    placeholder-gray-400
                                    focus:ring-2
                                    focus:ring-purple-500
                                    focus:border-purple-500
                                    focus:outline-none
                                    transition
                                    shadow-sm
                                "
                            />

                        </div>

                        {/* PASSWORD */}

                        <div>

                            <label
                                className="
                                    block
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                    mb-2
                                "
                            >
                                Password
                            </label>

                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                                className="
                                    w-full
                                    px-4
                                    py-3
                                    rounded-lg
                                    border
                                    border-gray-300
                                    bg-white
                                    text-gray-900
                                    placeholder-gray-400
                                    focus:ring-2
                                    focus:ring-purple-500
                                    focus:border-purple-500
                                    focus:outline-none
                                    transition
                                    shadow-sm
                                "
                            />

                        </div>

                    </>

                ) : (

                    <div>

                        <p
                            className="
                                text-sm
                                text-green-700
                                bg-green-50
                                p-3
                                mb-4
                                rounded
                                border
                                border-green-200
                            "
                        >
                            An OTP has been sent to your email.
                            Please verify your account.
                        </p>

                        <label
                            className="
                                block
                                text-sm
                                font-semibold
                                text-gray-700
                                mb-2
                            "
                        >
                            Verification Code (OTP)
                        </label>

                        <input
                            type="text"
                            required
                            placeholder="6-digit code"
                            value={otp}
                            onChange={(e) =>
                                setOtp(e.target.value)
                            }
                            maxLength="6"
                            className="
                                w-full
                                px-4
                                py-3
                                rounded-lg
                                border
                                border-gray-300
                                bg-white
                                text-gray-900
                                placeholder-gray-400
                                focus:ring-2
                                focus:ring-purple-500
                                focus:border-purple-500
                                focus:outline-none
                                transition
                                shadow-sm
                                font-bold
                                tracking-widest
                                text-center
                                text-lg
                            "
                        />

                    </div>

                )}

                {/* BUTTON */}

                <button
                    type="submit"
                    disabled={loading}
                    className="
                        w-full
                        bg-purple-700
                        text-white
                        font-bold
                        py-3
                        rounded-lg
                        hover:bg-purple-800
                        focus:ring-4
                        focus:ring-purple-200
                        transition
                        shadow-md
                        mt-4
                    "
                >

                    {loading
                        ? 'Processing...'
                        : (
                            showOTP
                                ? 'Verify & Complete'
                                : 'Sign Up'
                        )
                    }

                </button>

            </form>

            {/* LOGIN LINK */}

            {!showOTP && (

                <p
                    className="
                        text-center
                        mt-6
                        text-gray-600
                    "
                >

                    Already have an account?

                    <Link
                        to="/login"
                        className="
                            text-purple-700
                            font-bold
                            hover:underline
                            ml-1
                        "
                    >
                        Sign in
                    </Link>

                </p>

            )}

        </div>

    );

};

export default Register;
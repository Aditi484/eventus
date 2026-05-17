import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, verifyOtp } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setError('');

        try {

            if (!showOTP) {

                const data = await login(
                    email,
                    password
                );

                if (data.role === 'admin') {

                    navigate('/admin');

                } else {

                    navigate('/dashboard');

                }

            } else {

                const data = await verifyOtp(
                    email,
                    otp
                );

                if (data.role === 'admin') {

                    navigate('/admin');

                } else {

                    navigate('/dashboard');

                }

            }

        } catch (err) {

            if (err.needsVerification) {

                setShowOTP(true);

                setError(
                    'Account not verified. A new OTP has been sent to your email.'
                );

            } else {

                setError(
                    err.response?.data?.error ||
                    err.message ||
                    'Login failed'
                );

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div
            className="
                max-w-md
                mx-auto
                mt-20
                bg-white
                p-8
                rounded-xl
                shadow-lg
                border
                border-gray-100
            "
        >

            <div className="text-center mb-8">

                <h2
                    className="
                        text-3xl
                        font-extrabold
                        text-gray-900
                        mb-2
                    "
                >
                    Welcome Back
                </h2>

                <p className="text-gray-500">
                    Sign in to your Eventus account
                </p>

            </div>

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

            <form
                onSubmit={handleSubmit}
                className="space-y-6"
            >

                {!showOTP ? (

                    <>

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
                    "
                >

                    {loading
                        ? 'Processing...'
                        : (
                            showOTP
                                ? 'Verify OTP & Log In'
                                : 'Sign In'
                        )
                    }

                </button>

            </form>

            <p
                className="
                    text-center
                    mt-8
                    text-gray-600
                "
            >

                Don't have an account?

                <Link
                    to="/register"
                    className="
                        text-purple-700
                        font-bold
                        hover:underline
                        ml-1
                    "
                >
                    Sign up
                </Link>

            </p>

        </div>

    );

};

export default Login;
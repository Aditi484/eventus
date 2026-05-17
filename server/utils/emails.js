
const dotenv= require('dotenv');
dotenv.config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

exports.sendBookingEmail = async (userEmail, userName, eventTitle) => {

    try {

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: 'Event Booking Confirmed',
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px;">
                    <h2>Booking Confirmed 🎉</h2>
                    <p>Hello ${userName},</p>
                    <p>Your booking for <b>${eventTitle}</b> has been confirmed successfully.</p>
                    <p>Thank you for using Eventora.</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);

        console.log(`Booking email sent to ${userEmail}`);

    } catch (error) {

        console.error('Error sending booking email:', error);

    }

};

exports.sendOTPEmail = async (userEmail, otp, type) => {

    try {

        const title =
            type === 'account_verification'
                ? 'Verify your Evenus Account'
                : 'Event Booking Verification';

        const msg =
            type === 'account_verification'
                ? 'Please use the following OTP to verify your new EventUS account.'
                : 'Please use the following OTP to verify and confirm your event booking.';

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: title,
            html: `
                <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
                    <h2 style="color:#111;">${title}</h2>
                    <p>${msg}</p>

                    <div style="
                        font-size:32px;
                        font-weight:bold;
                        letter-spacing:5px;
                        margin:20px 0;
                        color:#2563eb;
                    ">
                        ${otp}
                    </div>

                    <p>This OTP will expire in 5 minutes.</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);

        console.log(`OTP email sent to ${userEmail} for ${type}`);

    } catch (error) {

        console.error(`Error sending OTP email to ${userEmail} for ${type}:`, error);

    }

};
        



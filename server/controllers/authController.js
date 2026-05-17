const User = require('../models/user');
const OTP  =require('../models/OTP');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');
const {sendOTPEmail} =require ('../utils/emails');






exports.registerUser = async (req, res) => {

    const { name, email, password } = req.body;
        let userExists=await User.findOne({email});

        if(userExists)
        {
            return res.status(400).json({error:'User already exists'});
        }

          
        const salt = await bcrypt.genSalt(10);
        const hashedpassword= await bcrypt.hash(password,salt);
    try {

        const user = await User.create({ name, email, password: hashedpassword ,role:'user',});
      
       

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    console.log(`OTP for ${email}: ${otp}`);
     await OTP.create({email,otp,action :'account_verification'});

    await sendOTPEmail(email,otp,'account_verification');
      
    res.status(201).json({
        
        message: 'User registered successfully.Please check your email for OTP verification',
        email: user.email
    })

    } catch (error) {

        res.status(400).json({
            error: error.message
        });

    }
};


exports.loginUser = async (req, res) => {

    const { email, password } = req.body;

    try {

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
                
            });
        }
         const isMatch = await bcrypt.compare(password, user.password);
          if (!isMatch) {

          return res.status(400).json({
        error: 'Invalid credentials.Please sign up'
        });
          }  
    if (!user.isVerified && user.role=='user') {

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await OTP.deleteMany({
        email,
        action: 'account_verification'
    });

    await OTP.create({
        email,
        otp,
        action: 'account_verification'
    });

    await sendOTPEmail(email, otp, 'account_verification');

    return res.status(400).json({
        error: 'Account not verified. A new OTP has been sent to your email.'
    });

}

         res.status(200).json({
            message: 'Login successful',
            _id:user._id,
            name:user.name,
            email:user.email,
            role: user.role,
            token: generateToken(user._id,user.role)

        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};
exports.verifyOtp = async (req, res) => {

    const { email, otp } = req.body;

    const otpRecord = await OTP.findOne({
        email,
        otp,
        action: 'account_verification'
    });

    if (!otpRecord) {

        return res.status(400).json({
            error: 'Invalid or expired OTP'
        });

    }

    const user =await User.findOneAndUpdate(
        { email },
        { isVerified: true }
    );

    await OTP.deleteMany({
        email,
        action: 'account_verification'
    }); 

    res.json({
        message: 'Account verified successfully. You can now log in.',
        _id:user._id,
        name:user.name,
        email:user.email,
        role: user.role,
         token: generateToken(user._id,user.role)

    });

};

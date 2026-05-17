const express =require('express');
const dotenv=require('dotenv');
dotenv.config();
const cors=require('cors');
const mongoose =require('mongoose');
const authRoutes=require('./routes/auth.js')
const eventRoutes=require('./routes/events.js');
const bookingRoutes=require('./routes/booking.js');

mongoose.connect(process.env.MONGODB_URI)
.then(()=> {
    console.log('Connected to MongoDB');
})
.catch((error)=>{
    console.error(`Error connecting to MongoDB:`,error);
});

const app=express();
app.use(cors());
app.use(express.json())
app.use('/api/auth',authRoutes);
app.use('/api/events',eventRoutes);
app.use('/api/bookings',bookingRoutes);
const PORT= process.env.PORT ||5000;
app.listen(PORT,() => { 
    console.log(`Server is running on port ${PORT}`) 
});
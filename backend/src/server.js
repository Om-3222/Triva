
import app from './app.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('DB connected'));

app.listen(process.env.PORT, () => console.log('Server running'));
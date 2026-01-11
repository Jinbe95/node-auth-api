import dotenv from 'dotenv';
dotenv.config();
import app from './app.js';
import { connectDB } from './config/db.js';

connectDB();

const PORT = 3000;
app.listen(3000, () => {
    console.log(`Server corriendo en el puerto ${PORT}`);
});
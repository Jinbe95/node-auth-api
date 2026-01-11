import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";


export const registerUser = async ({ email, password }) => {
    const userExists = await User.findOne({ email });
    if (userExists) {
        throw new Error("Usuario ya registrado");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        email,
        password: hashedPassword,
    });

    return {
        id: user._id,
        email: user.email,
    };
};


export const loginUser = async ({ email, password }) => {
    const user = await User.findOne({ email });
    if (!user) {
        throw new Error("Email o password invalido");
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
        throw new Error("Email o password invalido")
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role,
    },
        process.env.JWT_SECRET,
        { expiresIn: '1h' });

    return { token };
};
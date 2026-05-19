import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

import User from "../models/User.js";

/* =========================
   SIGNUP
========================= */

export const signup = async (req, res) => {

    try {

        const {
            username,
            email,
            password,
            gender,
            age
        } = req.body;

        /* Validation */
        if (
            !username ||
            !email ||
            !password ||
            !gender ||
            !age
        ) {
            return res.status(400).json({
                ok: false,
                message: "All fields are required",
            });
        }

        /* Existing User */
        const existingUser =
            await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                ok: false,
                message: "User already exists",
            });
        }

        /* Hash Password */
        const hashedPassword =
            await bcrypt.hash(password, 10);

        /* Create User */
        const user = await User.create({

            username,

            email,

            password: hashedPassword,

            gender,

            age,

        });

        res.status(201).json({

            ok: true,

            message: "Account created successfully",

            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },

        });

    } catch (error) {

        res.status(500).json({

            ok: false,

            message: error.message,

        });
    }
};


/* =========================
   SIGNIN
========================= */

export const signin = async (req, res) => {

    try {

        const { email, password } = req.body;

        /* Check User */
        const user =
            await User.findOne({ email });

        if (!user) {

            return res.status(400).json({

                ok: false,

                message: "User not found",

            });
        }

        /* Compare Password */
        const isMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!isMatch) {

            return res.status(400).json({

                ok: false,

                message: "Invalid credentials",

            });
        }

        /* Generate JWT */
        const token = jwt.sign(

            {
                id: user._id,
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d",
            }
        );

        res.status(200).json({

            ok: true,

            message: "Login successful",

            token,

            user: {

                id: user._id,

                username: user.username,

                email: user.email,

            },

        });

    } catch (error) {

        res.status(500).json({

            ok: false,

            message: error.message,

        });
    }
};

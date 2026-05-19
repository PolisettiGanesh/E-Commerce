import User from "../models/User.js";
export const signup = async (req, res) => {
    try {
        const { username, email, password, gender, age } = req.body;

        // validation
        if (!username || !email || !password || !gender || !age) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        // create user
        const user = await User.create({
            username,
            email,
            password,
            gender,
            age
        });

        res.status(201).json({
            message: "User created",
            user: user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// SIGNIN
export const signin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        // compare password (plain text)
        if (user.password !== password) {
            return res.status(400).json({
                message: "Wrong password"
            });
        }

        res.status(200).json({
            message: "Login successful",
            user: user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

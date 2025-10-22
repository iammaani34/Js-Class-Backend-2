import User from '../models/user.model.js';

const registerUser = async (req, res) => {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json(
            {
                success: false,
                message: "All fields are required"
            }
        );
    }

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json(
                {
                    success: false,
                    message: "Email already in use"
                }
            );
        }


        const user = await User.create(
            {
                username,
                email,
                password
            }
        );
        if (!user) {
            return res.status(500).json(
                {
                    success: false,
                    message: "User registration failed"
                }
            );
        }

        return res.status(201).json(
            {
                success: true,
                message: "User registered successfully",
                user
            }
        );
    } catch (error) {
        console.log(error);
    }
}




const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json(
            {
                success: false,
                message: "All fields are required"
            }
        );
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json(
                {
                    success: false,
                    message: "User not found"
                }
            );
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json(
                {
                    success: false,
                    message: "Invalid credentials"
                }
            );
        }

        const payload = {
            userID: user._id,
            role: user.role
        }

        storeCookies(res, payload);

        // const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });
        // res.cookie('token', token, {
        //     httpOnly: true,
        //     secure: process.env.NODE_ENV === 'production',
        //     sameSite: 'strict',
        //     maxAge: 24 * 60 * 60 * 1000 // 1 day
        // });


        return res.status(200).json(
            {
                success: true,
                message: "User logged in successfully",
                user
            }
        );
    }
    catch (error) {
        console.log(error);
    }
}

export { registerUser };
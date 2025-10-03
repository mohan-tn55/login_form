import User from "../models/User";
import jwt from 'jsonwebtoken'

//  Middlewarw tp protect routes



export const protectRoute = async (req, res, next) => {
    try {
        const token = req.headers.token;
        const decoded = jwt.verify(token, process.env.JWT_SECRET)


        const user = await User.findById(decoded.userId).select("-password");
        if (!user) return res.json({success: false, message: "User not fount"});

        req.user = user;
        next();
    } catch (error) {
        if (!user) return res.json({success: false, message: error.massege});
    }
}
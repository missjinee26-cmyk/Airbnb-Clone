const jwt = require("jsonwebtoken");
const User = require('../models/User');

exports.isLoggedIn = async(req, res, next) => {
    const authHeader = req.header('Authorization');
    const token = req.cookies.token || (authHeader && authHeader.replace('Bearer ', ''));
    if(!token){
        return res.status(401).json({ 
            success: false,
            message: 'Login first to access this page', 
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
        req.user = await User.findById(decoded.id);
        next();
    } catch(error){
        console.error('JWT verification error:',error);
        return res.status(401).json({
            success:false,
            message:'Invalid token',
        });
    }
};
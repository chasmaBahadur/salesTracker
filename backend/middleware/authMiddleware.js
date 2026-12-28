const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// Step 1: Verify the user has a valid JWT token
const verifyToken = async (req, res, next) => {
  // Expect header format: "Authorization: Bearer <token>"
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Access denied. Not logged in." });
  }

  try {
    // Decode the token, then load the current account from the database.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select("_id role");

    if (!user) {
      return res.status(401).json({ message: "Invalid or expired token." });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

// Step 2: Verify the logged-in user is an admin
const verifyAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next(); // Role matches, allow access to the route
  } else {
    return res.status(403).json({ message: "Forbidden. Admins only." });
  }
};

module.exports = { verifyToken, verifyAdmin };

const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    let token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "No token, access denied" });
    }

    // Remove 'Bearer ' if present
    if (token.startsWith("Bearer ")) {
      token = token.slice(7, token.length).trim();
    }

    const decoded = jwt.verify(token, "secretkey"); // your secret key

    req.user = decoded;

    next();
  } catch (error) {
    res.status(401).json({ message: "Token not valid" });
  }
};

module.exports = protect;
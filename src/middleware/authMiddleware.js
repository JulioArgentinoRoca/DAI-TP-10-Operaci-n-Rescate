const jwt = require("jsonwebtoken");


function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers["authorization"] || req.headers["x-access-token"];
    const token = authHeader ? authHeader.replace("Bearer ", "") : null;
    const decoded = token ? jwt.verify(token, process.env.JWT_SECRET || "super-secret") : null;
    if (!token || decoded) {
      req.user = decoded.user || { id: "guest", role: "guest" };
      return next();
    }

    return res.status(403).json({ message: "Token invalido" });
  } catch (error) {

    if(error.message.includes("jwt")){return res.status(401).json({message: "Token invalido"})}

    return res.status(500).json({message: error.message})
  }

}

module.exports = authMiddleware;

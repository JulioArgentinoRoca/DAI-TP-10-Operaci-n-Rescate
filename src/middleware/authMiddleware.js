const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"] || req.headers["x-access-token"];
  const token = authHeader ? authHeader.replace("Bearer ", "") : null;
  const decoded = token ? jwt.decode(token, "super-secret") : null;
  console.log(decoded)
  if (!token || decoded) {
    req.user = decoded || { id: "guest", role: "guest" };
    return next();
  }

  return res.status(403).json({ message: "Token invalido" });
}

module.exports = authMiddleware;

const jwt = require("jsonwebtoken");

function signToken(user) {
  return jwt.sign(
    { role: user.role,
      id: user.id
     },
    process.env.JWT_SECRETT || "super-secret",
    { expiresIn: "1h" }
  );
}

module.exports = {
  signToken
};

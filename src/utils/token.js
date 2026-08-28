const jwt = require("jsonwebtoken");

function signToken(user) {
  return jwt.sign(
    { user: user
     },
    process.env.JWT_SECRET || "super-secret",
    { expiresIn: "1s" }
  );
}

module.exports = {
  signToken
};

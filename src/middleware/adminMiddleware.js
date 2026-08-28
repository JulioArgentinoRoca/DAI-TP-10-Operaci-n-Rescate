const { users } = require("../data/db.js");

function adminMiddleware(req, res, next) {
    const user = req.user
    if(!user.role || user.role != "admin"){return res.status(401).json({ message: "Credenciales invalidas" });}

    

    return next()
}

module.exports = adminMiddleware;
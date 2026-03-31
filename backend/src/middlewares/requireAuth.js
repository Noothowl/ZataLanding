const requireAuth = (req, res, next) => { 
    if (!req.user) {
        return res.status(401).json({ message: "Acceso denegado. Debe iniciar sesión" });
    }
    next();
}
module.exports = {requireAuth};
const authorize = (allowedRoles) =>{
    return (req, res, next) => {
        if(!req.user) {
            return res.status(401).json({message: "No autorizado"});
        }

        if(allowedRoles.includes(req.user.role)){
            next();
        }else{
            return res.status(403).json({message: "Acceso denegado"});
        }
    }
}

module.exports = { authorize };
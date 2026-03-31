const jwt = require('jsonwebtoken');
const {prisma} = require('../prismaClient');
//------------------------------------------------------------Middleware de deserializacion de usuario------------------------------------------------------------\\
//Este middleware se encarga de verificar el token de autenticacion incluido en las cookies de la solicitud, y si es valido, obtiene la informacion del usuario correspondiente y la adjunta al objeto req para que pueda ser utilizada por los siguientes middlewares o controladores.
//Entradas: req.cookies.access_token (token JWT de autenticacion)
//Salida: Si el token es valido, se adjunta la informacion del usuario a req.user y se llama a next() para continuar con la siguiente funcion en la cadena de middlewares. Si el token no es valido o ha expirado, se borra la cookie de autenticacion y se llama a next() sin adjuntar ningun usuario, lo que resultara en una solicitud no autenticada para los siguientes middlewares o controladores.
const deserializeUser = async (req, res, next) => {
    const token = req.cookies.access_token;
    if (!token){
        return next();
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await prisma.user.findUnique({
            where: {id_user: decoded.id},
            include: {company: true},
        });
        if (!user || user.deleted_at){
            res.clearCookie("access_token");
            return next();
        }
        req.user = {
            id: user.id_user,
            username: user.username,
            email: user.email,
            role: user.role,
            companyId: user.company_id,
            companySlug: user.company.slug
        };
        next();
    }catch (error){
        res.clearCookie("access_token");
        return next();
    }
}

module.exports = { deserializeUser };
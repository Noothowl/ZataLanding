const argon2 = require('argon2');
const jwt = require('jsonwebtoken');
const { prisma } = require('../prismaClient');
const crypto = require('crypto');
const path = require('path');


//------------------------------------------------------------Funcion de inicio de sesion------------------------------------------------------------\\
//Esta funcion maneja el proceso de inicio de sesion de un usuario, verificando sus credenciales y generando un access token y un refresh token si son validas, luego devuelve el token y la informacion del usuario.
//Busca al usuario en la base de datos utilizando el identificador proporcionado (que puede ser un correo electronico o un nombre de usuario con el formato "empresa.nombre"), y busca en base al slug de la empresa y el nombre de usuario.
//Entradas: req.body.identifier (nombre de usuario o correo electronico), req.body.password (contraseña)
//Salida: Respuesta JSON con el token JWT y la informacion del usuario si las credenciales son validas, o un mensaje de error si no lo son.
//Formato de salida hacia el Frontend: JSON object con las siguientes propiedades:
// - message: string
// - user: object (si las credenciales son validas) con las siguientes propiedades:
//   - id: number
//   - username: string
//   - email: string
//   - companySlug: string
const loginHandler = async (req, res) =>{
    const {identifier, password} = req.body;
    try{
        let user = null;
        if(identifier.includes('@')){
            user = await prisma.user.findUnique({
                where: {
                    email: identifier,
                },
                
                include: { company: true}
                });
        }else if(identifier.includes('.')){
            const parts = identifier.split('.');
            if(parts.length < 2){
                return res.status(401).json({message: 'Credenciales incorrectas. Usar "empresa.nombre"'});
            }
            const slug = parts[0];
            const username = parts[1];
            console.log("Buscando usuario con username: ", username, " y slug: ", slug);
            user = await prisma.user.findFirst({
                where:{
                    username: username,
                    company: {
                        slug: slug,
                    },
                    
                },
                include: { company: true}
            })
        }else{
            return res.status(401).json({message: "Credenciales incorrectas"});
        }
        if (!user){
            return res.status(401).json({message: "Credenciales incorrectas"});
        }
        if( user.deletedAt){
            return res.status(403).json({message: "Cuenta eliminada, contacte al administrador de su empresa para mas informacion"});
        }
        const isValidPassword = await argon2.verify(user.password, password);
        if (!isValidPassword){
            return res.status(401).json({message: "Credenciales incorrectas"});
        }
        const token = jwt.sign(
            {
                id: user.id_user,
                username: user.username,
            }, 
            process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN}
        );
        const refreshToken = crypto.randomUUID();
        await prisma.refreshToken.create({
            data: {
                token: refreshToken,
                userId: user.id_user,
                expiresAt: new Date(Date.now() + parseInt(process.env.JWT_RENEW_EXPIRES_IN) * 24 * 60 * 60 * 1000), 
            }
        })
        
        res.cookie("access_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: parseInt(process.env.JWT_EXPIRES_IN) * 60 * 1000,
        });
        res.cookie("refresh_token", refreshToken,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:"lax",
            path: "/api/auth",
            maxAge: parseInt(process.env.JWT_RENEW_EXPIRES_IN) * 24 * 60 * 60 * 1000, 
        })
        res.json({
            message: "Inicio de sesión exitoso",
            user:{
                id: user.id_user,
                username: user.username,
                email: user.email,
                role: user.role,
                companyId: user.company_id,
                companySlug: user.company.slug
                
                }
        });
        
    }catch (error){
        console.error(error);
        res.status(500).json({message: "Error interno del servidor al iniciar sesión"});
    }
};
//------------------------------------------------------------Funcion de cierre de sesion------------------------------------------------------------\\
//Esta funcion maneja el proceso de cierre de sesion de un usuario, eliminando el refresh token asociado al usuario en la base de datos y limpiando las cookies de access token y refresh token.
//Entradas: req.cookies.refresh_token (token de renovacion)
//Salida: Respuesta JSON con un mensaje de exito si el logout es exitoso, o un mensaje de error si ocurre algun problema durante el proceso.
const logoutHandler = async (req, res) => {
    const refreshToken = req.cookies.refresh_token;
    if (refreshToken){
        try{
            await prisma.refreshToken.delete({
                where: {token: refreshToken},
            }).catch((error) => {});
        }catch(error){
            console.error("Error al eliminar el token de renovación en logout:", error);
        }
    }
    
    res.clearCookie('access_token');
    res.clearCookie('refresh_token', {path: "/api/auth"});
    res.json({message: "Logout exitoso"});
    
}
//------------------------------------------------------------Funcion de renovacion de token------------------------------------------------------------\\
//Esta funcion maneja el proceso de renovacion de token de un usuario, verificando el refresh token proporcionado en las cookies, y si es valido, genera un nuevo access token y un nuevo refresh token, actualizando el refresh token en la base de datos y devolviendo el nuevo access token al cliente.
//Entradas: req.cookies.refresh_token (token de renovacion)
//Salida: Respuesta JSON con un mensaje de exito si el token es renovado exitosamente, o un mensaje de error si el token no es valido o ha expirado.

const renewTokenHandler = async (req, res) => {
    try{
        const refreshToken = req.cookies.refresh_token;
        if (!refreshToken){
            return res.status(401).json({message: "No se proporcionó un token de renovación"});
        }
        const storedToken = await prisma.refreshToken.findUnique({
            where: {token: refreshToken},
            include: {user: {include: {company: true}}}
        });
        if (!storedToken){
            res.clearCookie("access_token");
            res.clearCookie("refresh_token", {path: "/api/auth"});
            return res.status(401).json({message: "Token no válido"})
        }
        if (storedToken.revoked || storedToken.expiresAt < new Date()){
            res.clearCookie("access_token");
            res.clearCookie("refresh_token", {path: "/api/auth"});
            return res.status(401).json({message: "Sesión expirada, por favor inicie sesión nuevamente"});
        }
        const user =storedToken.user;
        const newAccessToken = jwt.sign(
            {id: user.id_user, username: user.username},
            process.env.JWT_SECRET,
            {expiresIn: process.env.JWT_EXPIRES_IN}
        );
        res.cookie("access_token", newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: parseInt(process.env.JWT_EXPIRES_IN) * 60 * 1000
        });

        const newRefreshToken = crypto.randomUUID();
        await prisma.refreshToken.update({
            where: {token: refreshToken},
            data: {token: newRefreshToken, expiresAt: new Date(Date.now()+ parseInt(process.env.JWT_RENEW_EXPIRES_IN) * 24 * 60 * 60 * 1000)}
        })

        res.cookie("refresh_token", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:"strict",
            path: "/api/auth",
            maxAge: parseInt(process.env.JWT_RENEW_EXPIRES_IN) * 24 * 60 * 60 * 1000, 
        })
        res.json({message: "Token renovado exitosamente"});
    }catch(error){
        res.status(500).json({message: "Error al renovar sesión"});
    }
    
    
}
module.exports = {loginHandler, logoutHandler, renewTokenHandler};
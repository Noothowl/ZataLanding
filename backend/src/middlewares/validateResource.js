const validateResource = (schema) => (req, res, next) => {
    try{
        schema.parse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        next();
    }catch (error){
        console.error("Error de validación: ", error);
        const ErrorList = error.errors || error.issues || [];
        const formattedErrors = ErrorList.length > 0 ? ErrorList.map(err => err.message) : [error.message || "Error de validación desconocido"];
        return res.status(400).json({message: "Validación fallida", errors: formattedErrors});
    }
};
module.exports = {validateResource};
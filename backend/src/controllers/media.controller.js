const path = require('path');
const fs = require('fs');

// Leemos la carpeta desde el .env, si no existe, usamos una por defecto por seguridad
const UPLOADS_DIR = process.env.UPLOADS_DIR 
    ? path.resolve(process.env.UPLOADS_DIR) 
    : path.join(__dirname, '../uploads/');

const obtenerImagen = (req, res) => {
    try {
        const { filename } = req.params;
        const allowedExtensions = ['.png', '.jpg', '.jpeg', '.webp', '.svg'];
        const ext = path.extname(filename).toLowerCase();
        
        if (!allowedExtensions.includes(ext)) {
            return res.status(403).json({ message: "Formato de archivo no permitido" });
        }
        const safeFilename = path.basename(filename);
        const imagePath = path.normalize(path.join(UPLOADS_DIR, safeFilename));

        if (!imagePath.startsWith(path.normalize(UPLOADS_DIR))) {
            return res.status(403).json({ message: "Violación de acceso detectada" });
        }

        if (fs.existsSync(imagePath)) {
            res.setHeader('Cache-Control', 'public, max-age=86400'); 
            return res.sendFile(imagePath);
        } else {
            return res.status(404).json({ message: "Recurso no localizado" });
        }

    } catch (error) {
        console.error("Error en Media Controller:", error);
        res.status(500).json({ message: "Error interno procesando el medio" });
    }
};

module.exports = { obtenerImagen };
//Aca se ve la logica de las rutas protegidas, es decir, de devolver el componente solo si el usuario esta logeado, si no lo está, lo devuelve al login
import {Navigate, Outlet} from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const ProtectedRoute = ({allowedRoles}) =>{
    const { isAuthenticated, loading, user } = useAuth();
    if (loading) return <div>Cargando verificaciones de seguridad...</div>
    if (!isAuthenticated) return <Navigate to= "login" replace />;
    if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/unauthorized" replace />;
    return <Outlet />;
}
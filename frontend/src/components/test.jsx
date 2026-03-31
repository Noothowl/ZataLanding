import { useState, useEffect } from "react";
// 1. COMENTAMOS EL CONTEXTO Y LA API POR AHORA
// import { useAuth } from "../context/AuthContext";
// import api from '../api/axios';

export const ManagertestDashboard = () => {
    // 2. CREAMOS UN USUARIO FALSO TEMPORAL
    const user = { companySlug: "Mi Práctica S.A.", companyId: 1 };
    
    // 3. PONEMOS DATOS FALSOS PARA QUE LA TABLA NO ESTÉ VACÍA
    const [users, setUsers] = useState([
        { id_user: 1, username: 'juan.perez', email: 'juan@empresa.com' },
        { id_user: 2, username: 'maria.gomez', email: 'maria@empresa.com' }
    ]);
    
    const [loading, setLoading] = useState(false); // Lo ponemos en false para ver la tabla
    const [errors, setError] = useState(null);
    const [selectedUsers, setSelectedUsers] = useState([]);
     
    // 4. COMENTAMOS EL EFECTO DE AXIOS TEMPORALMENTE
    /*
    useEffect(()=>{
        // ... (tu código de axios)
    }, [user?.companyId]);
    */

    const toggleSelection = (userId) => {
        if (selectedUsers.includes(userId)){
            setSelectedUsers(selectedUsers.filter(item => item !== userId));
        } else {
            setSelectedUsers([...selectedUsers, userId]);
        }
    };

    return(
        <div className="p-6 bg-gray-100 min-h-screen flex justify-center items-start">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col w-full max-w-4xl h-[80vh] mt-10">
                
                {/* --- HEADER --- */}
                <div className="flex justify-between items-center p-4 border-b border-gray-200">
                    {/* Al tener los divs mal anidados antes, esto se rompía visualmente. Ahora está corregido */}
                    <h2 className="text-lg font-semibold text-gray-700">Equipo de {user?.companySlug}</h2>
                    <div className="flex gap-3">
                        <input type="text" placeholder="Buscar usuarios..." className="px-3 py-1.5 border border-gray-300 rounded-md text-sm"/>
                        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded-md text-sm font-medium transition">Agregar</button>
                    </div>
                </div>

                {/* --- TABLA --- */}
                <div className="flex-1 overflow-y-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 sticky top-0 shadow-sm">
                            <tr className="text-gray-600 text-sm border-b">
                                <th className="p-4 w-12 text-center">-</th>
                                <th className="p-4 font-medium">Usuario</th>
                                <th className="p-4 font-medium">Email</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {loading ? (
                                <tr><td colSpan="3" className="p-8 text-center text-gray-500">Cargando Usuarios...</td></tr>
                            ) : users.length === 0 ? (
                                <tr><td colSpan="3" className="p-8 text-center text-gray-500">No hay usuarios registrados</td></tr>
                            ) : (
                                users.map((u) =>(
                                    <tr key={u.id_user} className="border-b hover:bg-gray-50 transition">
                                        
                                        {/* COLUMNA 1: CHECKBOX */}
                                        <td className="p-4 text-center">
                                            <input type="checkbox"
                                                checked={selectedUsers.includes(u.id_user)}
                                                onChange={() => toggleSelection(u.id_user)}
                                                className="rounded border-gray-300"
                                            />
                                        </td>
                                        
                                        {/* COLUMNA 2: USUARIO (Te faltaba esto) */}
                                        <td className="p-4 font-medium text-gray-900">{u.username}</td>
                                        
                                        {/* COLUMNA 3: EMAIL (Te faltaba esto) */}
                                        <td className="p-4 text-gray-500">{u.email}</td>

                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* --- FOOTER DE ACCIONES (Agregado para completar el diseño) --- */}
                <div className="flex justify-between items-center p-4 border-t bg-gray-50 rounded-b-lg">
                    <div className="flex gap-2">
                        <button disabled={selectedUsers.length !== 1} className="px-4 py-1.5 border border-gray-300 rounded-md text-sm bg-white disabled:opacity-50 transition">Modificar</button>
                        <button disabled={selectedUsers.length === 0} className="px-4 py-1.5 border border-red-300 text-red-600 rounded-md text-sm bg-white disabled:opacity-50 transition">Eliminar</button>
                    </div>
                </div>

            </div>
        </div>
    )
}
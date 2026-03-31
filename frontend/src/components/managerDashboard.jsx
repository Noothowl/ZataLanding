import {useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from '../api/axios';

export const ManagerDashboard = () =>{
    const {user} = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errors, setError] = useState(null);
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [searchUser, setSearchUser] = useState("");
    const [showDeletedUsers, setShowDeletedUsers] = useState(false);

    const [showUserForm, setShowUserForm] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [userFormData, setUserFormData] = useState({username: '', email: '', password: '', role: 'USUARIO_INTERNO'});


     
    useEffect(()=>{
        const fetchUsesrs = async () =>{
            if(!user || !user.companyId) return;
            try{

                setLoading(true);
                const endpoint = showDeletedUsers ? `/users/company/deleted/${user.companyId}` : `/users/company/active/${user.companyId}`;
                const response = await api.get(endpoint);
                setUsers(response.data.users || response.data);
                setError(null);

            }catch(error){
                console.error('Error fetching usuarios: ', error);
                setError(error.response?.data?.message || "Error al cargar usuarios");
            }finally{
                setLoading(false);
            }
        };
        fetchUsesrs();
    }, [user?.companyId, showDeletedUsers]);
    const toggleSelection = (userId) =>{
        if (selectedUsers.includes(userId)){
            setSelectedUsers(selectedUsers.filter(item => item !== userId));
        }else{
            setSelectedUsers([...selectedUsers, userId]);
        }
    };
    const handleDeleteUsers = async () =>{
        const confirm = window.confirm(`¿Estás seguro de que deseas eliminar ${selectedUsers.length} usuario(s)? Esta acción no se puede deshacer.`);
        if (!confirm) return;
        try{
            await Promise.all(selectedUsers.map(id => api.delete(`/users/${id}`)));
            setUsers(users.filter(user => !selectedUsers.includes(user.id_user)));
            setSelectedUsers([]);
            setError(null);
        }catch(error){
            setError(error.response?.data?.message || "Error al eliminar usuarios");
        }
    }
    const handleRestoreUsers = async () =>{
        const confirm = window.confirm(`¿Estás seguro de que deseas restaurar ${selectedUsers.length} usuario(s)?`);
        if (!confirm) return;
        try{
            await Promise.all(selectedUsers.map(userId => api.patch(`/users/restore/${userId}`)));
            setUsers(users.filter(user => !selectedUsers.includes(user.id_user)));
            setSelectedUsers([]);
            setError(null);
        }catch(error){
            setError(error.response?.data?.message || "Error al restaurar usuarios");
        }
    }
    const showCreateUserForm = () =>{
        setError(null);
        setEditingUser(null);
        setUserFormData({username: '', email: '', password: '', role: 'USUARIO_INTERNO'});
        setShowUserForm(true);
    }
    const showEditUserForm = () =>{
        setError(null);
        if (selectedUsers.length !== 1) return;
        const user = users.find(u => u.id_user === selectedUsers[0]);
        if (user) {
            setEditingUser(user.id_user);
            setUserFormData({username: user.username, email: user.email, password: '', role: user.role});
            setShowUserForm(true);
        }
    }
    const handleUserFormChange = (e) =>{
        setError(null);
        let {name, value} = e.target;
        if(name === 'username') {
            value = value.replace(/\s+/g, '_');
        }
        setUserFormData({...userFormData, [e.target.name]: value})
    }
    const handleUserFormSubmit = async (e) =>{
        e.preventDefault();
        setError(null);
        try{
            const payload = {...userFormData, companyId: user.companyId};
            if(editingUser && payload.password ==="") delete payload.password;
            if (editingUser){
                await api.patch(`/users/${editingUser}`, payload);
                setUsers(users.map(user => user.id_user === editingUser ? {...user, ...payload}: user));
            }else{
                const response = await api.post('/users/internal', payload);
                setUsers([...users, response.data.user]);
            }
            setShowUserForm(false);
        }catch(error){
            const data = error.response?.data;
            if (data && data.errors && Array.isArray(data.errors) && data.errors.length > 0) {
                const mensajesDetallados = data.errors.map(err => {
                    if (typeof err === 'string') return err; 
                    if (err.message) {
                        const campo = err.path ? `(${err.path[err.path.length - 1]}) ` : '';
                        return `${campo}${err.message}`;
                    }
                    return JSON.stringify(err);
                }).join(" | ");
                setError(`Error de validación: ${mensajesDetallados}`);
                
            } else {            
                setError(data?.message || data?.error || "Error al guardar el usuario");
            }
        }
    }
    const filteredUsers = users.filter(user=> user.username.toLowerCase().startsWith(searchUser.toLowerCase())|| user.email.toLowerCase().startsWith(searchUser.toLowerCase()));
    return(
        <div className = "p-6 bg-gray-200 lg:min-h-0 lg:h-[calc(100vh-56px)] flex justify-center">
            <div className ="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col w-full max-w-4xl h-[80vh]">
                <div className="flex justify-between items-center p-4 border-b border-gray-200 gap-3">
                    <h2 className = "text-lg font-semibold text-gray-700 mr-auto">Equipo de {user?.companySlug}</h2>
                    <label className="flex items-center gap-3 text-xs text-gray-500 cursor-pointer mt-1">
                        <input type="checkbox" checked= {showDeletedUsers} onChange={(e) => setShowDeletedUsers(e.target.checked)} className="rounded border-gray-300 text-red-600 focus:ring-red-500" />
                        Mostrar usuarios eliminados
                    </label>
                    <div className="flex gap-3">
                        <input type="text" placeholder="Buscar usuarios..." className="px-3 py-1.5 border rounded-md text-sm" value = {searchUser} onChange={(e) => setSearchUser(e.target.value)} />
                        <button onClick={showCreateUserForm} className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-md text-sm font-medium transition">Agregar</button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <table className ="w-full text-left border-collapse table-fixed">
                        <thead className = "bg-gray-50 sticky top-0 shadow-sm">
                            <tr className="text-gray-600 text-sm border-b">
                                <th className="p-4 w-12 text-center">-</th>
                                <th className = "p-4 font-medium sm:w-1/2 ">Usuario</th>
                                <th className = "p-4 font-medium w-auto hidden md:table-cell ">Email</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {loading ? (
                                <tr><td colSpan="4" className="p-8 text-center text-gray-500">Cargando Usuarios...</td></tr>
                            ) : filteredUsers.length === 0 ? (
                                <tr><td colSpan="4" className="p-8 text-center text-gray-500">No hay usuarios registrados</td></tr>
                            ) : (
                                filteredUsers.map((user) =>(
                                    <tr key={user.id_user} className={`border-b hover:bg-gray-200 transition ${showDeletedUsers ? 'bg-red-100 hover:bg-red-200 text-red-900':'hover:bg-gray-50'}`}>
                                        <td className = "p-4 text-center">
                                            <input type="checkbox"
                                                checked = {selectedUsers.includes(user.id_user)}
                                                onChange = {() => toggleSelection(user.id_user)}
                                                className= "rounded border-gray-300 text-black-600"
                                                />
                                        </td>
                                        <td className="p-4 font-medium text-gray-900 truncate max-w-0">{user.username}</td>
                                        <td className="p-4 text-gray-500 hidden sm:table-cell truncate max-w-0">{user.email}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="flex justify-between items-center p-4 border-t bg-gray-50 rounded-b-lg">
                    <div className ="flex gap-2">
                            {showDeletedUsers ? (
                                <button disabled={selectedUsers.length === 0} onClick={handleRestoreUsers} className="px-4 py-1.5 border border-blue-300 text-blue-700 rounded-md  text-sm bg-white disabled:hover:bg-white hover:bg-blue-300 disabled:opacity-50  transition">Restaurar usuarios</button>
                            ):(
                                <>
                                    <button disabled={selectedUsers.length !== 1} onClick={showEditUserForm} className="px-4 py-1.5 border rounded-md text-sm disabled:opacity-50 transition">Modificar</button>
                                    <button disabled = {selectedUsers.length === 0} onClick={handleDeleteUsers} className="px-4 py-1.5 border border-red-300 text-red-600 rounded-md  text-sm bg-white disabled:opacity-50 transition">Eliminar ({selectedUsers.length})</button>
                                </>
                            )}
                            
                    </div>
                    <div className="flex gap-2 text-sm items-center">
                        <span className="text-gray-500 mr-2">Pág 1</span>
                        <button className="px-3 py-1 border rounded-md bg-white hover:bg-gray-100">&lt;</button>
                        <button className="px-3 py-1 border rounded-md bg-white hover:bg-gray-100">&gt;</button>

                    </div>
                    
                </div>
                {showUserForm && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
                            <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center">
                                <h3 className="text-lg font-semibold">{editingUser? 'Editar usuario' : 'Crear nuevo usuario'}</h3>
                                <button onClick={()=>{setShowUserForm(false); setError(null);}} className="text-gray-500 hover:text-gray-700">&times;</button>
                            </div>
                            <form onSubmit={handleUserFormSubmit} className="p-6">
                                {errors && (
                                    <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-md text-sm">
                                        {errors}
                                    </div>
                                )}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de usuario</label>
                                    <input type ="text" name = "username" value={userFormData.username} onChange={handleUserFormChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" name="email" value={userFormData.email} onChange={handleUserFormChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña {editingUser && <span className="text-gray-500 font-normal">(Solo si se edita)</span> }</label>
                                    <input type="password" name ="password" value={userFormData.password} onChange={handleUserFormChange} className="w-full px-3 py-2 border border-gray-300 rounded-md"/>
                                </div>
                                <div className ="flex justify-end gap-3">
                                    <button type="button" onClick={()=>{setShowUserForm(false); setError(null)}} className="px-4 py-2 bg-gray-500 border-gray-300 text-sm hover:bg-gray-100">Cancelar</button>
                                    <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Guardar</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
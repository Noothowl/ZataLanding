import {useState, useEffect} from "react";
import api from '../api/axios';



export const AdminDashboard = () => {
    const [companies, setCompanies] = useState([]);
    const [loadingCompanies, setLoadingCompanies] = useState(true);
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [errors, setError] = useState(null);  
    const [searchCompany, setSearchCompany] = useState("");
    const [showDeletedCompanies, setShowDeletedCompanies] = useState(false);
    const [companyInfo, setCompanyInfo] = useState(null);

    const [users, setUsers] = useState([]);
    const [loadingUsers, setLoadingUsers] = useState(false);
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [searchUser, setSearchUser] = useState("");
    const [showDeletedUsers, setShowDeletedUsers] = useState(false);

    const [showCompanyform, setShowCompanyForm] = useState(false);
    const [editingCompany, setEditingCompany] = useState(null);
    const [companyFormData, setCompanyFormData] = useState({'name': '', slug:''});

    const [showUserForm, setShowUserForm] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [userFormData, setUserFormData] = useState({username: '', email: '', password: '', role: 'USUARIO_INTERNO'});

    useEffect(()=>{
        const fetchCompanies = async () =>{
            setSelectedCompany(null);
            try{
                const endpoint = showDeletedCompanies ? '/companies/deleted' : '/companies/active';
                const response = await api.get(endpoint);
                setCompanies(response.data.companies || response.data);
                setError(null);
            }catch (error){
                console.error('Error fetching companies: ', error);
                setError(error.response?.data?.message || "Error al cargar empresas");
            }finally{
                setLoadingCompanies(false);
            }
        };
        fetchCompanies();
    }, [showDeletedCompanies]);

    useEffect(()=>{
        setSelectedUsers([]);
        const fetchUsers = async () =>{
            if (!selectedCompany) {
                setUsers([]);
                return;
            }
            try{
                setLoadingUsers(true);
                setSelectedUsers([]);
                const endpoint = showDeletedUsers ? `/users/company/deleted/${selectedCompany}` : `/users/company/active/${selectedCompany}`;
                const response = await api.get(endpoint);
                setUsers(response.data.users);
                setError(null);
            }catch(error){
                console.error('Error fetching users: ', error);
                setError(error.response?.data?.message || "Error al cargar los usuarios")
                setUsers([]);
            }finally{
                setLoadingUsers(false);
            }
            
        }
        fetchUsers();
    }, [selectedCompany, showDeletedUsers]);

    const fetchCompanyInfo = async (companyId) =>{
        try{
            const slug = companies.find(c => c.id_company === companyId)?.slug;
            setCompanyInfo(slug);
        }catch(error){
            console.error('Error fetching company info: ', error);
        }
    }
    const toggleSelection = (userId) => {
        if(selectedUsers.includes(userId)) setSelectedUsers(selectedUsers.filter(item => item !== userId));
        
        else setSelectedUsers([...selectedUsers, userId]);
        
    }

    const handleDeleteUsers = async () =>{
        const confirm = window.confirm(`¿Estás seguro de eliminar ${selectedUsers.length} usuario(s)?`);
        if (!confirm) return;
        try{
            await Promise.all(selectedUsers.map(userId => api.delete(`/users/${userId}`)));
            setUsers(users.filter(user => !selectedUsers.includes(user.id_user)));
            setSelectedUsers([]);
            setError(null);
        }catch(error){
            setError(error.response?.data?.message || "Error al eliminar usuarios");
        }
    }

    const handleRestoreUsers = async () =>{
        const confirm = window.confirm(`¿Estás seguro de restaurar ${selectedUsers.length} usuario(s)?`);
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
    const handleRestoreCompany = async () =>{
        if(!selectedCompany) return;
        const confirm = window.confirm(`¿Estás seguro de restaurar esta empresa? Esto restaurará a todos sus usuarios eliminados junto con ella.`);
        if (!confirm) return;
        try{
            await api.patch(`/companies/restore/${selectedCompany}`);
            setCompanies(companies.filter(company => company.id_company !== selectedCompany));
            setSelectedCompany(null);
            setError(null);
        }catch(error){
            setError(error.response?.data?.message || "Error al restaurar empresa");
        }
    }

    const handleDeleteCompany = async () =>{
        if (!selectedCompany) return;
        const confirm = window.confirm(`¿Estás seguro de eliminar esta empresa? Esto eliminará a todos sus usuarios.`);
        if (!confirm) return;
        try{
            await api.delete(`/companies/${selectedCompany}`);
            setCompanies(companies.filter(company => company.id_company !== selectedCompany));
            setSelectedCompany(null);
            setUsers([]);
            setError(null);
        }catch(error){
            setError(error.response?.data?.message || "Error al eliminar empresa");
        }
    }
    const ShowCreateCompanyForm = () =>{
        setEditingCompany(null);
        setCompanyFormData({name: '', slug: ''});
        setShowCompanyForm(true);
    };
    const showEditCompanyForm = () =>{
        if (!selectedCompany) return;
        const company = companies.find(c => c.id_company === selectedCompany);
        if (company){
            setEditingCompany(company.id_company);
            setCompanyFormData({name: company.name, slug: company.slug});
            setShowCompanyForm(true);
        }
    }
    const handleCompanyFormChange = (e) =>{
        let { name, value } = e.target;
        if (name === 'slug') {
            value = value.toLowerCase().replace(/\s+/g, '_');
        }

        setCompanyFormData({...companyFormData, [name]: value});
    }

    const handleCompanyFormSubmit = async (e) =>{
        e.preventDefault();
        setError(null);
        try{
            if (editingCompany){
                await api.patch(`/companies/${editingCompany}`, companyFormData);
                setCompanies(companies.map(company => 
                    company.id_company === editingCompany ? { ...company, ...companyFormData } : company
                ));
            }else{
                const response = await api.post('/companies', companyFormData);
                setCompanies([...companies, response.data.company || response.data]); 
            }
            setShowCompanyForm(false);
        }catch(error){
            console.error("Motivo del rechazo 400:", error.response?.data);
            setError(error.response?.data?.message || error.response?.data?.error || "Error al guardar empresa");
        }
    };

    const showCreateUserForm = () =>{
        setError(null);
        if(!selectedCompany) return;
        setEditingUser(null);
        setUserFormData({username: '', email: '', password: '', role: 'USUARIO_INTERNO'});
        setShowUserForm(true);
    };
    const showEditUserForm = () => {
        setError(null);
        if (selectedUsers.length !== 1) return; 
        const user = users.find(u => u.id_user === selectedUsers[0]);
        if (user) {
            setEditingUser(user.id_user);
            setUserFormData({ username: user.username, email: user.email, password: '', role: user.role });
            setShowUserForm(true);
        }
    };
    const handleUserFormChange = (e) => {
        setError(null);
        let { name, value } = e.target;
        if (name === 'username') {
            value = value.replace(/\s+/g, '_');
        }
        setUserFormData({ ...userFormData, [e.target.name]: value });

    };
    const handleUserFormSubmit = async (e) =>{
        e.preventDefault();
        setError(null);
        try{
            const payload = { ...userFormData, companyId: selectedCompany };
            if (editingUser && payload.password === "") delete payload.password; //Si se esta editando un usuario y no se ingresa contraseña, no se actualiza la contraseña
            if (editingUser){
                await api.patch(`/users/${editingUser}`, payload);
                setUsers(users.map(user => 
                    user.id_user === editingUser ? { ...user, ...payload } : user
                ));
            }else{
                if( payload.role === "ADMINISTRADOR_INTERNO"){
                    const response = await api.post('/users/managers', payload);
                    setUsers([...users, response.data.user || response.data]);
                }else{
                    const response = await api.post('/users/internal', payload); 
                    setUsers([...users, response.data.user || response.data]);
                }
                
            }
            setShowUserForm(false);
        } catch(error){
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
    };
    //filtro de busqueda dinamico
    const filteredCompanies = companies.filter(company => company.name.toLowerCase().startsWith(searchCompany.toLowerCase()) || company.slug.toLowerCase().startsWith(searchCompany.toLowerCase()));
    const filteredUsers = users.filter(user => user.username.toLowerCase().startsWith(searchUser.toLowerCase()) || user.email.toLowerCase().startsWith(searchUser.toLowerCase()));
    

    return(
        <div className ="p-6 bg-gray-200 min-h-screen lg:min-h-0 lg:h-[calc(100vh-56px)] flex flex-col lg:flex-row gap-6 items-stretch justify-center w-full lg:overflow-hidden">
           
            <div className="bg-white border rounded-lg shadow-sm flex flex-col w-full lg:w-1/3 overflow-hidden">
                <div className="flex justify-between items-center p-4 h-20 border-b shrink-0 gap-3">
                    <h2 className ="text-lg font-semibold mr-auto">Panel de empresas</h2>
                    <label className = "flex items-center gap-2 text-xs text-gray-500 cursor-pointer mt-1">
                    <input type="checkbox" checked={showDeletedCompanies} onChange={(e) => setShowDeletedCompanies(e.target.checked)} className="rounded border-gray-300 text-red-600 focus:ring-red-500" />
                    Mostrar empresas eliminadas
                    </label>
                    <div className="flex gap-3">
                        <input type="text" placeholder="Buscar empresa..." className="px-3 py-1.5 border rounded-md text-sm" onChange={(e) => setSearchCompany(e.target.value)}/>
                        {!showDeletedCompanies && (
                            <button onClick={ShowCreateCompanyForm} className="bg-green-600 text-white px-4 py-1.5 rounded-md text-sm font-medium transition hover:bg-green-700">Agregar</button>
                        )}
                    </div>  
                </div>
                <div className="flex-1 overflow-y-auto min-h-0">
                    <table className="w-full text-left border-collapse cursor-pointer">
                        <thead className="bg-gray-50 sticky top-0 shadow-sm border-b">
                            <tr className="text-gray-600 text-sm">
                                <th className = "p-4 font-medium">ID</th>
                                <th className = "p-4 font-medium">Nombre</th>
                                <th className="p-4 font-medium">Slug</th>
                            </tr>
                        </thead>
                        <tbody className = "text-sm">
                            {loadingCompanies ?(
                                <tr><td colSpan="3" className ="p-4 text-center">Cargando Empresas...</td></tr>
                            ) :  companies.length ===0 ? (
                                    <tr><td colSpan="3" className = "p-8 text-center text-gray-500" >No hay empresas</td></tr>
                            ) : (
                                filteredCompanies.length === 0 ? (
                                    <tr><td colSpan="3" className = "p-8 text-center text-gray-500" >No se encontraron empresas</td></tr>   
                            ) : (
                                filteredCompanies.map(company => (
                                    <tr key={company.id_company}
                                        onClick ={() => {setSelectedCompany(company.id_company); fetchCompanyInfo(company.id_company)}} 
                                        className={`border-b transition cursor-pointer 
                                            ${showDeletedCompanies 
                                                ? (selectedCompany ===company.id_company ? "bg-red-200 border-l-4 border-l-red-600 text-red-900" : "bg-red-50 hover:bg-red-100 text-red-800 border-l-4 border-l-transparent")
                                                : (selectedCompany ===company.id_company ? "bg-gray-300 border-l-4 border-l-gray-600" : "hover:bg-gray-100 border-l-4 border-l-transparent")
                                            }`}
                                    >
                                        <td className="p-4 font-medium">{company.id_company}</td>
                                        <td className="p-4 font-medium">{company.name}</td>
                                        <td className = "p-4 font-medium">{company.slug}</td>
                                    </tr>
                                )))
                            )}
                        </tbody>

                    </table>
                </div>
                <div className="flex justify-between items-center px-4 h-16 border-t bg-gray-50 shrink-0">
                    <div className="flex gap-2">
                        {showDeletedCompanies ? (
                            <button disabled={!selectedCompany} onClick={handleRestoreCompany} className ="px-4 py-1.5 border border-blue-300 text-blue-700 rounded-md text-sm bg-white hover:bg-blue-300 disabled:opacity-50 transition">Restaurar empresa</button>
                        ) : (
                            <>
                                <button disabled={!selectedCompany} onClick={showEditCompanyForm} className="px-4 py-1.5 border border-gray-300 rounded-md text-sm bg-white hover:bg-gray-400 disabled:hover:bg-gray-50 disabled:opacity-50 transition">Modificar</button>
                                <button disabled={!selectedCompany} onClick={handleDeleteCompany} className="px-4 py-1.5 border border-red-300 rounded-md text-sm text-red-600 bg-white hover:bg-red-300 disabled:hover:bg-red-50 disabled:opacity-50 transition">Eliminar</button>
                            </>
                        )}
                        
                    </div>
                    <div className="flex gap-2 text-sm items-center">
                        <span className="text-gray-500 mr-2"> Pág 1</span>
                        <button className="px-2 py-1 border border-gray-300 rounded-md bg-white hover:bg-gray-100">&lt;</button>
                        <button className="px-2 py-1 border border-gray-300 rounded-md bg-white hover:bg-gray-100">&gt;</button>
                    </div>
                </div>

            </div>

            <div className="bg-white border rounded-lg shadow-sm flex flex-col w-full lg:w-2/3 flex-1 overflow-hidden">
                {!selectedCompany ? (
                    <div className="p-12 text-center text-gray-500 m-auto">
                        <span className="text-lg">Selecciona una empresa para ver sus usuarios</span>
                    </div>
                ) : (
                    <>
                        <div className="flex justify-between items-center p-4 h-20 border-b border-gray-200 shrink-0 gap-3">
                            <h2 className="text-lg font-semibold text-gray-700 mr-auto">Usuarios de {companyInfo}</h2>
                            <label className= "flex items-center gap-2 text-xs text-gray-500 cursor-pointer mt-1">
                            <input type="checkbox" checked={showDeletedUsers} onChange={(e) => setShowDeletedUsers(e.target.checked)} className="rounded border-gray-300 text-red-600 focus:ring-red-500"/>
                            Ver usuarios eliminados
                            </label>
                            <div className="flex gap-3">
                                <input type="text" placeholder="Buscar usuario..." onChange={(e) => setSearchUser(e.target.value)} className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"/>
                                {!showDeletedUsers &&(
                                    <button onClick={showCreateUserForm} className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-md text-sm font-medium transition shadow-sm">Agregar</button>
                                )}
                                
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto min-h-0">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-gray-50 sticky top-0 shadow-md border-b">
                                    <tr className="text-gray-600 text-sm">
                                        <th className ="p-4 w-12 text-center">-</th>
                                        <th className= "p-4 font-medium">Usuario</th>
                                        <th className="p-4 font-medium">email</th>
                                        <th className="p-4 font-medium">Rol</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loadingUsers ? (
                                        <tr><td colSpan="4" className= "p-8 text-center">Cargando Usuarios...</td></tr>
                                    ) : filteredUsers.length === 0 ?(
                                            <tr><td colSpan="4" className="p-8 text-center text-gray-500">No hay usuarios</td></tr>
                                    ) : (
                                        filteredUsers.map(user => (
                                            <tr key={user.id_user} className = {`border-b hover:bg-gray-200 transition ${showDeletedUsers ? 'bg-red-100 hover:bg-red-200 text-red-900' : 'hover:bg-gray-50'}`}>
                                                <td className ="p-4 text-center">
                                                    <input type="checkbox" 
                                                        checked={selectedUsers.includes(user.id_user)}
                                                        onChange={()=>toggleSelection(user.id_user)}
                                                        className="rounded border-gray-300"
                                                    />
                                                </td>
                                                <td className="p-4 font-medium">{user.username}</td>
                                                <td className ="p-4 font-medium">{user.email}</td>
                                                <td className="p-4 font-medium">{user.role}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>

                            </table>
                        </div>
                        <div className="flex justify-between items-center p-4 border-t bg-gray-50 shrink-0">
                            <div className="flex gap-2">
                                {showDeletedUsers ? (
                                        <button disabled={selectedUsers.length === 0} onClick={handleRestoreUsers} className ="px-4 py-1.5 border border-blue-300 text-blue-700 rounded-md text-sm bg-white hover:bg-blue-300 disabled:opacity-50 disabled:hover:bg-white transition">Restaurar usuarios</button>
                                    ) : (
                                        <>
                                            <button disabled={selectedUsers.length !==1} onClick={showEditUserForm} className="px-4 py-1.5 border border-gray-300 rounded-md text-sm bg-white hover:bg-gray-400 disabled:hover:bg-gray-50 disabled:opacity-50 transition">Modificar</button>
                                            <button disabled={selectedUsers.length === 0} onClick={handleDeleteUsers} className="px-4 py-1.5 border border-red-300 text-red-600 rounded-md text-sm bg-white hover:bg-red-300 disabled:hover:bg-red-50 disabled:opacity-50 transition">Eliminar ({selectedUsers.length})</button>
                                        </>
                                    )}
                            </div>     
                            <div className="flex gap-2 text-sm items-center">
                                <span className="text-gray-500 mr-2">Pág 1</span>
                                <button className="px-3 py-1 border border-gray-300 rounded-md bg-white hover:bg-gray-100">&lt;</button>
                                <button className="px-3 py-1 border border-gray-300 rounded-md bg-white hover:bg-gray-100">&gt;</button>
                            </div>    
                        </div>
                    </>
                )}
            </div>
            {showCompanyform && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center">
                            <h3 className="text-lg font-semibold">{editingCompany? 'Editar empresa' : 'Crear empresa'}</h3>
                            <button onClick={()=> {setShowCompanyForm(false); setError(null);}} className="text-gray-500 hover:text-gray-700 text-xl font-bold">&times;</button>
                        </div>

                        <form onSubmit={handleCompanyFormSubmit} className="p-6">
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la empresa</label>
                                <input type="text" name="name" value ={companyFormData.name} onChange={handleCompanyFormChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md"/>
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                                <input type="text" name="slug" value={companyFormData.slug} onChange={handleCompanyFormChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md"/>
                            </div>
                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={()=> {setShowCompanyForm(false); setError(null);}} className="px-4 py-1.5 border border-gray-300 rounded-md text-sm bg-white hover:bg-gray-600 hover:text-white">Cancelar</button>
                                <button type="submit" className="px-4 py-1.5 border border-blue-300 text-blue-600 rounded-md text-sm bg-white hover:bg-blue-50">Guardar</button>

                            </div>
                        </form>
                    </div>
                </div>
            )}
            {showUserForm &&(
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center">
                            <h3 className="text-lg font-semibold">{editingUser? 'Editar usuario' : 'Crear usuario'}</h3>
                            <button onClick={()=>{setShowUserForm(false); setError(null);}} className="text-gray-500 hover:text-gray-700 text-xl font-bold">&times;</button>
                        </div>

                        <form onSubmit={handleUserFormSubmit} className="p-6">
                            {errors && (
                                <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-md text-sm">
                                    {errors}
                                </div>
                            )}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de usuario</label>
                                <input type="text" name="username" value={userFormData.username} onChange={handleUserFormChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md"/>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input type="email" name="email" value={userFormData.email} onChange={handleUserFormChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md"/>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña {editingUser && <span className ="text-xs text-gray-500 font-normal">(Solo si se edita)</span>}</label>
                                <input type="password" name="password" value={userFormData.password} onChange={handleUserFormChange} required={!editingUser} className="w-full px-3 py-2 border border-gray-300 rounded-md"/>
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Rol</label>
                                <select name="role" value={userFormData.role} onChange={handleUserFormChange} className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white">
                                    <option value="ADMINISTRADOR_INTERNO">Manager</option>
                                    <option value="USUARIO_INTERNO">Usuario</option>
                                </select>
                            </div>
                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={()=>{setShowUserForm(false); setError(null);}} className="px-4 py-2 bg-gray-300 border border-gray-300 text-black rounded-md text-sm hover:bg-gray-600 hover:text-white">Cancelar</button>
                                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Guardar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

import {useState} from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginPage = () =>{
    const [formData, setFormData] = useState({identifier: '', password: ''});
    const[errorLocal, setErrorLocal] = useState(null);

    const navigate = useNavigate();
    const {signin} = useAuth();
    const handleChange = (e) =>{
        setFormData({...formData, [e.target.name]: e.target.value});
    };
    const handleSubmit = async (e) =>{
        e.preventDefault();
        setErrorLocal(null);
        try{
            await signin(formData);
            navigate('/dashboard');
        }catch(error){
            setErrorLocal(error.response?.data?.message || "Error al iniciar sesión");
        }
    };
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Iniciar Sesión</h2>
                {errorLocal && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm"> {errorLocal} </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Usuario o email</label>
                        <input type="text" name="identifier" required onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" placeholder="ej: empresa.usuario" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Contraseña</label>
                        <input type="password"  name="password" required onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
                    </div>
                    <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition">Iniciar Sesión</button>
                </form>
            </div>
        </div>
    )
}
export default LoginPage;
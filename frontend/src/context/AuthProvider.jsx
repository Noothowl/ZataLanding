import {useState, useEffect} from 'react';
import api from '../api/axios';
import {AuthContext} from './AuthContext';

export const AuthProvider = ({children})=>{
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const [errors, setError] = useState(null);

    const signin = async (credentials) =>{
        try{
            const response = await api.post('/auth/login', credentials);
            if (!response.data.user){
                setIsAuthenticated(false);
                setError(response?.data?.message || "Error al iniciar sesión");
                return;
            }
            setUser(response.data.user);
            setIsAuthenticated(true);
            setError([]);
            return response;
        }catch (error){
            setUser(null);
            setIsAuthenticated(false);
            setError(error.response?.data?.message || "Error al iniciar sesión");
            throw error;
        }
    };

    const logout = async () =>{
        try{
            await api.post('/auth/logout');
            setUser(null);
            setIsAuthenticated(false);
        }catch (error){
            console.error(error);
        }
    };

    useEffect(()=>{
        const checkLogin = async () =>{
            try{
                const response = await api.get('/users/profile');
                if (!response.data.user){
                    setIsAuthenticated(false);
                    setLoading(false);
                    return;
                }
                setUser(response.data.user);
                setIsAuthenticated(true);
            }catch (error){

                setUser(null);
                setIsAuthenticated(false);
            }finally {
                setLoading(false); 
            }
        };
        checkLogin();
    }, []);
    
    return (
        <AuthContext.Provider value ={{signin, logout, user, isAuthenticated, loading, errors}}> {children}</AuthContext.Provider>
    );
};
import {useState, useEffect} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import logo from '../assets/logo_zata.png';
import IconManager from '../utils/iconManager';
const ROLE_SUPER_ADMIN = import.meta.env.VITE_SUPER_ADMIN_ROLE_ID;
const ROLE_USER_MANAGER = import.meta.env.VITE_USER_MANAGER_ID;

const fetchProducts = async () =>{
    try {
        const response = await api.get('/productos');
        return response.data;
    }catch(error){
        console.error('Error fetching products:', error);
        return [];
    }  
}
export default function NavBar() {
    const {isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [isVisible, setIsVisible] = useState(true);
    const [activeMenu, setActiveMenu] = useState(null);
    useEffect(() => {
        let lastScrollY = window.scrollY;
        const handleScroll = () => {
            if(!isAuthenticated){
                if (window.scrollY > lastScrollY && window.scrollY > 50) {
                    setIsVisible(false); 
                } else {
                    setIsVisible(true); 
                }
            }else{
                setIsVisible(true); 
            }
            lastScrollY = window.scrollY;
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isAuthenticated]);
    const {data: products = [], isLoading} = useQuery({
        queryKey: ['productos', isAuthenticated],
        queryFn: fetchProducts,
        staleTime: 1000 * 60 * 5
    });
   
    const visibleProducts = isAuthenticated ? products : products.filter(product => !product.exclusive); 
    const groupedProducts = visibleProducts.reduce((groups, product) => {
        if (!groups[product.category]) groups[product.category] = [];
        groups[product.category].push(product);
        return groups;
    }, {}); 

    const handleLogout = async () =>{
        await logout();
        queryClient.clear();
        navigate('/');
    }
    return (
        <nav 
            className={`fixed top-0 w-full z-50 transition-transform duration-300 ease-in-out ${
                isVisible ? 'translate-y-0' : '-translate-y-full'
            } bg-black backdrop-blur-md border-b border-zinc-800`}
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between h-16">
                
                <div className="flex items-center gap-8 h-full">
                    <Link to="/" className="flex-shrink-0 cursor-pointer">
                        <img src={logo} alt="Logo ZATA" className="h-6 opacity-90 hover:opacity-100 transition" />
                    </Link>

                    <div className="hidden md:flex items-center h-full relative" onMouseLeave={() => setActiveMenu(null)}>
                        
                        <div className="flex items-center gap-6 h-full">
                            <button 
                                onMouseEnter={() => setActiveMenu('productos')} 
                                className={`text-sm font-medium transition-colors flex items-center gap-1 h-full ${activeMenu === 'productos' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
                            >
                                Productos
                                <svg className={`w-4 h-4 transition-transform duration-300 ${activeMenu === 'productos' ? 'rotate-180 opacity-100 text-white' : 'opacity-50'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                            </button>

                            <button 
                                onMouseEnter={() => setActiveMenu('beneficios')} 
                                className={`text-sm font-medium transition-colors flex items-center gap-1 h-full ${activeMenu === 'beneficios' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
                            >
                                Beneficios
                                <svg className={`w-4 h-4 transition-transform duration-300 ${activeMenu === 'beneficios' ? 'rotate-180 opacity-100 text-white' : 'opacity-50'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                            </button>

                            <Link to="/nosotros" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Nosotros</Link>
                        </div>

                        <div 
                            className={`absolute top-16 left-1/2 -translate-x-1/2 w-[720px] min-h-[240px] bg-zinc-950 border border-zinc-800 rounded-lg shadow-2xl transition-all duration-200 ease-out p-6 
                            ${activeMenu ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible pointer-events-none'}`}
                        >
                            {activeMenu === 'productos' && (
                            <div className="flex items-start justify-between gap-4 animate-in fade-in duration-200">
                                {Object.keys(groupedProducts).map((categoryName) => (
                                    <div key={categoryName} className="flex-1 flex flex-col min-w-0">
                                        <h3 className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1 truncate pr-2">{categoryName}</h3>
                                        
                                        <div className="flex flex-col gap-2 max-h-[50vh] overflow-y-auto pr-1 pb-1 scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
                                            {groupedProducts[categoryName].map((prod) => (
                                                <div 
                                                    key={prod.producto_id}
                                                    onClick={() => { setActiveMenu(null); navigate(`/producto/${prod.producto_id}`); }}
                                                    className="group/item flex items-start gap-2.5 p-1 pl-1.5 -ml-1.5 rounded-md cursor-pointer transition-colors hover:bg-zinc-800/50"
                                                >
                                                        <div className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded border border-zinc-800 bg-zinc-900/50 group-hover/item:border-zinc-700 transition-colors">
                                                            <IconManager name={prod.icon} className="w-8 h-8 text-zinc-500 group-hover:text-green-500 transition-colors" />
                                                        </div>
                                                        <div className="flex flex-col pt-0.5 min-w-0">
                                                            <h4 className="text-[12px] font-bold text-zinc-300 transition-colors group-hover/item:text-white leading-tight truncate">
                                                                {prod.name}
                                                            </h4>
                                                            <p className="text-[10px] text-zinc-500 line-clamp-2 leading-snug mt-0.5 pr-1">
                                                                {prod.summary}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeMenu === 'beneficios' && (
                                <div className="animate-in fade-in duration-200">
                                    <h3 className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-3">Sectores Estratégicos</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        {Object.keys(groupedProducts).map((categoryName) => {
                                            const urlSlug = categoryName.toLowerCase().replace(/\s+/g, '-');  
                                            return (
                                                <div 
                                                    key={categoryName}
                                                    onClick={() => { setActiveMenu(null); navigate(`/beneficios/${urlSlug}`); }}
                                                    className="group/item flex flex-col justify-center p-3.5 rounded-lg cursor-pointer bg-zinc-900/30 border border-zinc-800/50 hover:bg-zinc-800/80 hover:border-zinc-700 transition-all"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-[12px] font-bold text-zinc-200 transition-colors group-hover/item:text-white">
                                                            {categoryName}
                                                        </span>
                                                        <svg className="w-3.5 h-3.5 text-zinc-500 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 group-hover/item:text-green-500 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                                        </svg>
                                                    </div>
                                                    <p className="text-[10px] text-zinc-500 mt-1 line-clamp-1">
                                                        Soluciones de simulación para {categoryName.toLowerCase()}
                                                    </p>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <Link to="/contacto" className="hidden sm:block text-sm font-medium text-zinc-400 hover:text-white transition-colors">Contacto</Link>
                    
                    {!isAuthenticated ? (
                        <button onClick={()=> navigate("/login")} className="bg-white text-black hover:bg-zinc-200 text-sm font-bold py-1.5 px-4 rounded-md transition-colors shadow-sm">
                            Iniciar sesión
                        </button>
                    ) : (
                        <div className="flex items-center gap-4">
                            {user && <span className="text-sm text-zinc-500 hidden lg:block">Hola, {user.username || 'Operador'}</span>}
                            {(user?.role === ROLE_SUPER_ADMIN || user?.role === ROLE_USER_MANAGER) && ( 
                                <button onClick={()=> navigate("/dashboard")} className="bg-zinc-800 border border-zinc-700 hover:border-zinc-500 text-white text-sm font-medium py-1.5 px-4 rounded-md transition-colors">
                                    Panel
                                </button>
                            )}

                            <button onClick={handleLogout} className="text-sm font-bold text-red-500 hover:text-red-400 transition-colors">
                                Salir
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </nav>
    );
}

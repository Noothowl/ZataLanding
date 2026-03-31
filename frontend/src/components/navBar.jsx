import { useState, useEffect } from 'react' ;
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/Logo Zata.webp';

export function NavBar() {
    const {isAuthenticated, user, logout} = useAuth();
    const navigate = useNavigate();

    const [isVisible, setIsVisible] = useState(true);
    useEffect(() => {
        let lastScrollY = window.scrollY;
        const handleScroll = () => {
            if(!isAuthenticated){
                if (window.scrollY > lastScrollY) {
                    setIsVisible(false); // Ocultar la barra de navegación al desplazarse hacia abajo
                } else {
                    setIsVisible(true); // Mostrar la barra de navegación al desplazarse hacia arriba
                }
            }else{
                setIsVisible(true); // Siempre mostrar la barra de navegación para usuarios autenticados
            }
            
            lastScrollY = window.scrollY; // Actualizar la última posición de desplazamiento
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [isAuthenticated]);

    const handleLogout = async () =>{
        await logout();
        navigate('/');
    }
    const productos = [ //Luego sera una consulta a la base de datos para traer los productos
        {id : 1, category: 'Categoría 1', name: 'Producto 1', description: 'Descripción del producto 1', image:'', exclusive: false, summary: 'Resumen del producto 1'},
        {id : 2, category: 'Categoría 2', name: 'Producto 2', description: 'Descripción del producto 2', image:'', exclusive: true, summary: 'Resumen del producto 2'},
        {id : 3, category: 'Categoría 3', name: 'Producto 3', description: 'Descripción del producto 3', image:'', exclusive: false, summary: 'Resumen del producto 3'},
    ]

    return (
        <nav className={`${isVisible ? 'translate-y-0' : '-translate-y-full'} fixed top-0 w-full z-50 transition-transform duration-300 bg-black shadow-md`}>
            <div className="px-8 py-4 flex justify-between items-center mx-auto text-white">
                <div className="flex justify-start">
                    <Link to={isAuthenticated ? "/dashboard" : "/login"}>
                        <img src={logo} style={{width: "100px", height: "auto"}} className ="cursor-pointer"/> 
                    </Link> 
                </div>
                <div>
                    {isAuthenticated ? (
                        <span className="font-semibold text-gray-300">Panel de control</span>
                    ) : (
                        <>
                            <Link to="/" className="hover:text-gray-300 transition pr-3">Inicio</Link>
                            <Link to="/productos" className='hover:text-gray-300 transition pr-3'>Productos</Link>
                            <Link to="/nosotros" className='hover:text-gray-300 transition pr-3'>Conocenos</Link>
                            <Link to="/contacto" className='hover:text-gray-300 transition'>Contacto</Link>
                        </>
                    )}
                </div>
                <div>
                    {isAuthenticated ? (
                        <div> 
                            <div className="text-right hidden sm:block">
                                <p className="text-white font-medium">{user?.username}</p>
                            </div>
                            <button className="bg-red-600 hover:bg-red-700 px-4 py-1.5 rounded-md text-sm font-medium transition" onClick={handleLogout}>Cerrar sesión</button>
                        </div>
                    ) : (
                        <Link to="/login" className="text-white bg-green-600 hover:bg-green-700 px-4 py-1.5 rounded-md text-sm font-medium transition">Iniciar sesión</Link>
                    )}
                    
                </div>
            </div>
        </nav>
    );
}
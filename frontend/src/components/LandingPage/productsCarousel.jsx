import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import { getImageUrl } from '../../utils/imageHelper';

const fetchCarouselProducts = async () => {
    try {
        const response = await api.get('/productos');
        return response.data;
    } catch (error) {
        console.error('Error fetching carousel products:', error);
        return [];
    }
};

export function ProductCarousel() {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const { data: dbProducts = [], isLoading } = useQuery({
        queryKey: ['productos-carrusel', isAuthenticated],
        queryFn: fetchCarouselProducts,
        staleTime: 1000 * 60 * 5 
    });

    const visibleProducts = isAuthenticated 
        ? dbProducts 
        : dbProducts.filter(product => !product.exclusive);

    const products = visibleProducts.map((product) => {
        const nameParts = product.name.split(' ');
        const lastWord = nameParts.pop();
        const firstPart = nameParts.join(' ');

        const ctaText = product.ctaText || "Solicitar cotización";
        const textLower = ctaText.toLowerCase();
        
        let targetRoute = `/cotizar/${product.producto_id}`; 
        
        if (textLower.includes('demo')) {
            targetRoute = `/demo/${product.producto_id}`;
        } else if (textLower.includes('comprar') || textLower.includes('licencia')) {
            targetRoute = `/comprar/${product.producto_id}`;
        } else if (textLower.includes('acceso')) {
            targetRoute = `/contacto?asunto=acceso&id=${product.producto_id}`;
        }

        return {
            id: product.producto_id,
            title: firstPart || product.name,
            titleAccent: firstPart ? lastWord : '', 
            subtitle: product.summary, 
            description: product.shortDescription, 
            image: getImageUrl(product.image),
            
            buttonText: ctaText,
            targetRoute: targetRoute,
            
            bgColor: "from-black via-zinc-950 to-zinc-950",
            glowColor: `bg-${product.themeColor || 'green'}-500/20` 
        };
    });

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % products.length);
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);

    useEffect(() => {
        if (isPaused || products.length <= 1) return;
        
        const timer = setInterval(() => {
            nextSlide();
        }, 6000);
        
        return () => clearInterval(timer);
    }, [currentIndex, isPaused, products.length]);

    if (isLoading) {
        return (
            <div className="w-full h-[450px] md:h-[550px] bg-black flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-zinc-800 border-t-green-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (products.length === 0) return null;

    return (
        <div 
            className="relative w-full h-[600px] md:h-[550px] overflow-hidden bg-black flex items-center"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {products.map((product, index) => (
                <div 
                    key={product.id}
                    className={`absolute inset-0 w-full h-full flex items-center transition-opacity duration-1000 ease-in-out bg-gradient-to-r ${product.bgColor} ${
                        index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                >
                    <div className="max-w-7xl mx-auto w-full px-8 md:px-16 flex flex-col-reverse md:flex-row items-center justify-between gap-8 h-full">

                        <div className={`w-full md:w-1/2 text-center md:text-left space-y-4 transform transition-all duration-700 delay-200 ${index === currentIndex ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
                            
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                                {product.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">{product.titleAccent}</span>
                            </h1>
                            
                            <p className="text-sm md:text-base text-zinc-400 font-bold tracking-widest uppercase">
                                {product.subtitle}
                            </p>
                            
                            <p className="text-zinc-300 text-sm md:text-lg max-w-md mx-auto md:mx-0 leading-relaxed">
                                {product.description}
                            </p>
                            
                            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6 pt-4">

                                <button 
                                    onClick={() => navigate(product.targetRoute)} 
                                    className="bg-white text-black font-bold py-2.5 px-8 rounded-full hover:bg-zinc-200 transition shadow-lg w-full sm:w-auto"
                                >
                                    {product.buttonText}
                                </button>
                                
                                <button 
                                    onClick={() => navigate(`/producto/${product.id}`)} 
                                    className="text-white font-semibold text-sm border-b border-transparent hover:border-white transition pb-0.5 flex items-center gap-2 group w-full sm:w-auto justify-center"
                                >
                                    Más información
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>

                            </div>
                        </div>


                        <div className={`w-full md:w-1/2 flex justify-center md:justify-end relative transform transition-all duration-1000 ease-out ${index === currentIndex ? "scale-100 opacity-100 delay-100" : "scale-95 opacity-0"}`}>
                            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 blur-[80px] rounded-full opacity-70 ${product.glowColor}`}></div>
                            
                            <img
                                src={product.image}
                                alt={product.title}
                                className="relative z-10 w-2/3 md:w-full max-h-[200px] md:max-h-[400px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                    </div>
                </div>
            ))}

            <button 
                onClick={prevSlide}
                className="absolute left-2 sm:left-6 z-20 p-2 sm:p-3 bg-white/5 hover:bg-white/10 text-white rounded-full backdrop-blur-sm transition border border-white/10"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>

            <button 
                onClick={nextSlide}
                className="absolute right-2 sm:right-6 z-20 p-2 sm:p-3 bg-white/5 hover:bg-white/10 text-white rounded-full backdrop-blur-sm transition border border-white/10"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {products.map((_, index) => (
                    <div 
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-[4px] rounded-full cursor-pointer transition-all duration-500 ${
                            index === currentIndex ? "w-10 bg-white" : "w-4 bg-white/20 hover:bg-white/40"
                        }`}
                    ></div>
                ))}
            </div>

        </div>
    );
}
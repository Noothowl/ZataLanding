import { useState, useRef, useEffect} from 'react';
import { useLocation } from 'react-router-dom';
import {flow} from '../data/chatFlow';

export function ChatWidget() {

    const location = useLocation(); // Obtener la ubicación actual para personalizar el flujo de chat según la página
    const rutasSinChat = ['/login', '/dashboard']; // Rutas donde el chat no debería aparecer
    
    if (rutasSinChat.includes(location.pathname)) {
        return null; // No renderizar el chat si estamos en una ruta donde no debería aparecer
    }

    const [isOpen, setIsOpen] = useState(false); // Estado para controlar si el chat está abierto o cerrado
    const [currentStep, setCurrentStep] = useState('inicio'); // Paso actual en el flujo de chat
    const [chatHistory, setChatHistory] = useState([]); // Historial de mensajes del chat
    const [formData, setFormData] = useState({}); // Datos recopilados del usuario
    const [inputValue, setInputValue] = useState(''); // Valor del input del usuario

    
    const messagesEndRef = useRef(null); // Referencia para el scroll automático

    const stepData = flow[currentStep]; // Datos del paso actual
    // Efecto para agregar el mensaje del bot al historial cuando cambia el paso actual
    useEffect(() => {
        if (stepData) {
            setChatHistory(prev => [...prev, { sender: 'bot', text: stepData.message }]); // Agregar mensaje del bot al historial
        }
    }, [currentStep]);
    // Efecto para hacer scroll automático al final del chat cuando llega un nuevo mensaje
    useEffect(() => {
        if (isOpen){
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); // Desplazarse al final del chat 
        }
        
    }, [chatHistory, isOpen]); // Cada vez que llega un nuevo mensaje o se abre el chat, realiza el scroll

    const handleOptionClick = (nextStep) => {
        const option = stepData.options.find(opt => opt.nextStep === nextStep); // Encontrar la opción seleccionada
        setChatHistory(prev => [...prev, { sender: 'user', text: option.label }]); // Agregar mensaje del usuario al historial
        setCurrentStep(nextStep); // Avanzar al siguiente paso
    };
    const handleInputSubmit = (e) => {
        e.preventDefault();  //Evita que se refresque la pagina
        if (!inputValue.trim()) return; // Evitar enviar entradas vacías
        // Validar el input si hay un esquema definido
        if (stepData.schema) {
            const result = stepData.schema.safeParse(inputValue);
            if (!result.success) {
                const errorMessage = result.error.issues[0].message;
                setChatHistory(prev => [...prev,{sender: 'user', text: inputValue}, { sender: 'bot-error', text: `${errorMessage}` }]); // Agregar mensaje de error al historial
                setInputValue(''); // Limpiar el input
                return; 
            }
        }
        setFormData({ ...formData, [stepData.key]: inputValue }); // Guardar el dato ingresado
        setChatHistory(prev => [...prev, { sender: 'user', text: inputValue }]); // Agregar mensaje del usuario al historial
        setInputValue(''); // Limpiar el input
        setCurrentStep(stepData.nextStep); // Avanzar al siguiente paso
    };
    return (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end"> 
            {isOpen && (
                <div className="w-80 h-96 bg-white border border-gray-300 rounded-lg shadow-lg flex flex-col overflow-hidden mb-4 animate-fade-in-up origin-bottom-right transition-all transform duration-300">
                    <div className= "bg-green-700 p-4 text-white font-bold flex items-center justify-between shadow-md">
                        <div className = "flex items-center gap-2">
                            <span className="text-xl">chat</span>
                        <div>
                            <p className = "text-sm font-bold">Asistente Virtual</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className= "opacity-80 hover:opacity-100 transition-opacity duration-100 text-2xl ">-</button>
                </div>
                <div className = "flex-1 p-4 overflow-y-auto bg-gray-50 space-y-3">
                    {chatHistory.map((msg, index) => (
                        <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] p-3 text-sm shadow-sm ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : msg.sender === 'bot-error' ? 'bg-red-50 text-red-600 border border-red-200 rounded-2xl rounded-tl-none' : 'bg-white text-gray-800 border border-gray-100 rounded-2xl rounded-tl-none'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                <div className="p-3 bg-white border-t border-gray-100">
                    {stepData && stepData.type === 'input' ? (
                        <form onSubmit={handleInputSubmit} className="flex gap-2">
                            <input
                                type="text"
                                className= "flex-1 bg-gray-100 border-0 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-gray-500 focus:outline-none"
                                placeholder = "Escribe aquí..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                autoFocus
                            />
                            <button type="submit" className="bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-700 transition shadow-md">➤</button>
                        </form>
                    ) : stepData && stepData.options ? (
                        <div className="flex flex-wrap gap-2 justify-end">
                            {stepData.options.map((option, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleOptionClick(option.nextStep)} className= "bg-white text-green-600 text-xs font-semibold px-4 py-2 rounded-full border border-green-200 hover:bg-green-50 transition shadow-sm"
                                >{option.label}</button>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center p-2 bg-green-50 text-green-700 rounded-lg text-xs font-bold border border-green-200"> Datos registrados. ¡Gracias por contactarnos! </div>
                    )}
                </div>
            </div>
            )}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl transition-all duration-300 transform hover:scale-110 z-50 ${isOpen ? 'bg-gray-700 rotate-90 ' : 'bg-green-600 hover:bg-green-700'}`}>
                {isOpen ? '✖' : '💬'}
                </button>
        </div>
    );
}
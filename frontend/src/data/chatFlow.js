//En este archivo esta contenido el flujo del chat para la landpage, en este caso esta con una estructura JSON, para luego 
//ser interpretado por el componente de chat y renderizar los mensajes y opciones correspondientes segun el flujo definido aqui,
//es decir, que si se agregan mas opciones en este JSON, el componente de chat las tomará automaticamente sin necesidad de modificar su codigo.
//Tambien cuenta con validadores, para asegurar que los datos ingresados por el usuario sean correctos.
import { z } from "zod";

export const flow = {
  // El punto de partida
  inicio: {
    message: "¡Hola! 👋 Bienvenido a nuestro centro. ¿En qué puedo ayudarte hoy?",
    options: [
      { label: "📅 Agendar una Cita", nextStep: "pedir_nombre" },
      { label: "📍 Ver Ubicación", nextStep: "ubicacion" },
      { label: "🕒 Horarios de Atención", nextStep: "horarios" } //Agregar mas casos y cambiar los que estan ahora mismo
    ]
  },
  
  //- - - - - - - - - - - - - - - - - - - - - - -  Rama de Agendar Cita - - - - - - - - - - - - 
  
  pedir_nombre: {
    message: "¡Genial! Para comenzar, ¿cuál es tu nombre completo?", //Agregar la ubicacion dentro de este recuadro
    type: "input", // Aquí esperamos texto, no un botón
    key: "nombre", // Dónde guardaremos este dato
    nextStep: "pedir_email",
    schema: z.string().min(2, "El nombre es muy corto").max(50, "El nombre es muy largo").regex(/^[a-zA-Z\s]+$/, "El nombre solo puede contener letras y espacios") // Validador de Zod
  },
  pedir_email: {
    message: "¿Cuál es su correo electrónico?",
    type: "input",
    key: "email",
    nextStep: "confirmacion",
    schema: z.string().email("Por favor, ingresa un correo electrónico válido") // Validador de Zod
  },
  pedir_numero:{
    message: "Por último, ¿cuál es tu número de teléfono?",
    type: "input",
    key: "telefono",
    nextStep: "confirmacion",
    schema: z.string().min(8, "El número es muy corto").max(13, "El número es muy largo").regex(/^[0-9+\-\s]+$/, "El número solo puede contener dígitos, espacios, '+' y '-'") // Validador de Zod
  },
  confirmacion: {
    message: "Perfecto, estoy procesando tu solicitud...",
    type: "end", // Fin del flujo
    action: "submit_cita" // Acción especial a ejecutar
  },
  //agregar el mensaje de exito o error despues de la confirmacion

  //- - - - - - - - - - - - - - - - - - - - - - -  Ramas Informativas - - - - - - - - - - - - - -
  ubicacion: {
    message: "Estamos ubicados en algun lugar",
    options: [
      { label: "Volver al inicio", nextStep: "inicio" }
    ]
  },
  horarios: {
    message: "Atendemos de Lunes a Viernes de 9:00 a 18:00 hrs.",
    options: [
      { label: "Agendar ahora", nextStep: "pedir_nombre" },
      { label: "Volver", nextStep: "inicio" }
    ]
  }
};
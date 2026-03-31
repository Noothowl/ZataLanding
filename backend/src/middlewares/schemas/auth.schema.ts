import {z} from "zod";

export const loginSchema= z.object({
    body: z.object({
        identifier: z.string({ message: 'Correo o usuario requerido'}).min(3, { message: 'El identificador debe tener al menos 3 caracteres'}),
        password: z.string({ message: 'Contraseña requerida'}).min(6, { message: 'La contraseña debe tener al menos 6 caracteres'})
    }),
});

export type LoginInput = z.infer<typeof loginSchema>['body'];


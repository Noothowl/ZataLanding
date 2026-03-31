import {z} from "zod";
const managerRoles = process.env.USER_MANAGER_ID as string; 
const internalRoles = process.env.USER_USER_ID as string;
export const createUserSchema = z.object({ 
    body: z.object({
        companyId: z.number({ message: 'ID de la empresa requerido' }).positive().optional(),
        username: z.string({ message: 'Nombre del usuario requerido' }).min(1, { message: 'El nombre del usuario no puede estar vacío'}),
        email: z.string({ message: 'Correo del usuario requerido' }).email({ message: 'Correo inválido'}),
        password: z.string({ message: 'Contraseña requerida' }).min(6, { message: 'La contraseña debe tener al menos 6 caracteres'}),
        phone: z.string().min(8).max(13).optional(),
    }),
});

export const updateUserSchema= z.object({
    body: z.object({
        username: z.string({ message: 'Nombre de usuario requerido'}).min(3, { message: 'El nombre de usuario debe tener al menos 3 caracteres'}).optional(),
        email: z.string({ message: 'Correo requerido'}).email({ message: 'Correo inválido'}).optional(),
        password: z.string({ message: 'Contraseña requerida'}).min(6, { message: 'La contraseña debe tener al menos 6 caracteres'}).optional(),
        deletedAt: z.date({ message: 'Fecha de eliminación inválida'}).optional(),
        phone: z.string().min(8).max(13).optional(),
        role: z.enum([managerRoles, internalRoles], { message: 'Rol inválido' }).optional(),
        companyId: z.number({ message: 'ID de la empresa requerido' }).positive(),
    }).strict(),
});
export type CreateUserInput = z.infer<typeof createUserSchema>['body'];
export type UpdateUserInput = z.infer<typeof updateUserSchema>['body'];
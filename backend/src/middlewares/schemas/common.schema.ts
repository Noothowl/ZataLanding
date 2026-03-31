import {z} from "zod";

export const userIdParamSchema = z.object({
    params: z.object({
        id: z.string({ message: 'ID de usuario requerido' }).regex(/^\d+$/, { message: 'ID de usuario debe ser un número' }),
    }),
});

export type UserIdParam = z.infer<typeof userIdParamSchema>['params'];

export const getUserSchema = userIdParamSchema;
export const deleteUserSchema = userIdParamSchema;
export const restoreUserSchema = userIdParamSchema;

export const companyIdParamSchema = z.object({
    params: z.object({
        companyId: z.string({ message: 'ID de empresa requerido' }).regex(/^\d+$/, { message: 'ID de empresa debe ser un número' }),
    }),
});

export type CompanyIdParam = z.infer<typeof companyIdParamSchema>['params'];

export const getUsersByCompanySchema = companyIdParamSchema;
export const deleteCompanySchema = companyIdParamSchema;
export const restoreCompanySchema = companyIdParamSchema;
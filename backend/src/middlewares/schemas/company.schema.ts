import {z} from 'zod';
export const createCompanySchema = z.object({
  body: z.object({
    name: z.string({message: 'Nombre de la empresa requerido'}).min(1, { message: 'Nombre de la empresa no puede estar vacío'}),
    slug: z.string({message: 'Slug de la empresa requerido'}).min(1, { message: 'Slug de la empresa no puede estar vacío'}).regex(/^[a-zA-Z0-9_]+$/, { message: "El slug solo puede contener números y guiones bajos"}),  
  }),
});

export const updateCompanySchema = z.object({
  body: z.object({
    name: z.string({message: 'Nombre de la empresa requerido'}).min(1, { message: 'Nombre de la empresa no puede estar vacío'}).optional(),
    slug: z.string({message: 'Slug de la empresa requerido'}).min(1, { message: 'Slug de la empresa no puede estar vacío'}).regex(/^[a-zA-Z0-9_]+$/, { message: "El slug solo puede contener números y guiones bajos"}).optional(),  
    deletedAt: z.date({ message: 'Fecha de eliminación inválida'}).optional(),
  }).strict(),
  params: z.object({
    id: z.string({ message: 'ID de la empresa inválido'}).regex(/^\d+$/, { message: 'ID de la empresa inválido'}),
  }).strict(),
});

export type CreateCompanyInput = z.infer<typeof createCompanySchema>['body'];
export type UpdateCompanyInput = z.infer<typeof updateCompanySchema>['body'];
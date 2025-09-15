// import { z } from "zod";
// import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

// extendZodWithOpenApi(z);

// // ✅ User Model
// export const UserSchema = z.object({
//   id: z
//     .string()
//     .optional()
//     .openapi({ example: "b9a8c3b4-1c2d-3e4f-5a6b-7c8d9e0a1b2c" }),
//   name: z.string().min(3).openapi({ example: "Vishal" }),
//   email: z.string().email().openapi({ example: "vishal@me.com" }),
//   age: z.number().int().min(18).openapi({ example: 24 }),
// });

// // ✅ Request Schemas
// export const CreateUserSchema = UserSchema.omit({ id: true });
// export const UpdateUserSchema = UserSchema.partial().omit({ id: true });

// // Response Schemas
// export const UserResponseSchema = UserSchema;

// // ✅ Types
// export type User = z.infer<typeof UserSchema>;
// export type CreateUserInput = z.infer<typeof CreateUserSchema>;
// export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;

// ===================

// src/schemas/userSchema.ts
import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

extendZodWithOpenApi(z);

// Common schemas
export const UserIdSchema = z.object({
  id: z.string().min(1).openapi({ example: "12345" }),
});

export const CreateUserSchema = z.object({
  name: z.string().min(1).openapi({ example: "Vishal Patel" }),
  email: z.string().email().openapi({ example: "vishal@example.com" }),
});

export const UpdateUserSchema = z.object({
  name: z.string().min(1).optional().openapi({ example: "New Name" }),
  email: z.string().email().optional().openapi({ example: "new@email.com" }),
});

export const UserResponseSchema = z.object({
  id: z.string().openapi({ example: "12345" }),
  name: z.string(),
  email: z.string().email(),
});

export const UsersResponseSchema = z.array(UserResponseSchema);

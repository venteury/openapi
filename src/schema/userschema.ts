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

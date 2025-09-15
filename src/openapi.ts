// // src/openapi.ts
// import {
//   OpenAPIRegistry,
//   OpenApiGeneratorV3,
// } from "@asteasolutions/zod-to-openapi";
// import { CreateUserSchema, UserResponseSchema } from "./schema/userschema";

// const registry = new OpenAPIRegistry();

// // Register schemas
// registry.register("CreateUser", CreateUserSchema);
// registry.register("UserResponse", UserResponseSchema);

// // Register endpoint
// registry.registerPath({
//   method: "post",
//   path: "/users",
//   description: "Create a new user",
//   request: {
//     body: {
//       content: {
//         "application/json": { schema: CreateUserSchema },
//       },
//     },
//   },
//   responses: {
//     201: {
//       description: "User created successfully",
//       content: {
//         "application/json": { schema: UserResponseSchema },
//       },
//     },
//   },
// });

// const generator = new OpenApiGeneratorV3(registry.definitions);

// export const openApiSpec = generator.generateDocument({
//   openapi: "3.0.0",
//   info: {
//     title: "My API with Zod + OpenAPI",
//     version: "1.0.0",
//   },
//   servers: [{ url: "http://localhost:3000" }],
// });

//=======

// src/openapi.ts
import {
  OpenAPIRegistry,
  OpenApiGeneratorV3,
} from "@asteasolutions/zod-to-openapi";
import {
  UserIdSchema,
  CreateUserSchema,
  UpdateUserSchema,
  UserResponseSchema,
  UsersResponseSchema,
} from "./schema/userschema";

const registry = new OpenAPIRegistry();

// Register schemas
registry.register("UserId", UserIdSchema);
registry.register("CreateUser", CreateUserSchema);
registry.register("UpdateUser", UpdateUserSchema);
registry.register("UserResponse", UserResponseSchema);
registry.register("UsersResponse", UsersResponseSchema);

// Register paths
registry.registerPath({
  method: "get",
  path: "/users",
  description: "Get all users",
  responses: {
    200: {
      description: "List of users",
      content: { "application/json": { schema: UsersResponseSchema } },
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/users/{id}",
  description: "Get user by ID",
  request: { params: UserIdSchema },
  responses: {
    200: {
      description: "User found",
      content: { "application/json": { schema: UserResponseSchema } },
    },
    404: { description: "User not found" },
  },
});

registry.registerPath({
  method: "post",
  path: "/users",
  description: "Create a new user",
  request: {
    body: { content: { "application/json": { schema: CreateUserSchema } } },
  },
  responses: {
    201: {
      description: "User created",
      content: { "application/json": { schema: UserResponseSchema } },
    },
  },
});

registry.registerPath({
  method: "put",
  path: "/users/{id}",
  description: "Update user by ID",
  request: {
    params: UserIdSchema,
    body: { content: { "application/json": { schema: UpdateUserSchema } } },
  },
  responses: {
    200: {
      description: "User updated",
      content: { "application/json": { schema: UserResponseSchema } },
    },
    404: { description: "User not found" },
  },
});

registry.registerPath({
  method: "delete",
  path: "/users/{id}",
  description: "Delete user by ID",
  request: { params: UserIdSchema },
  responses: {
    204: { description: "User deleted successfully" },
    404: { description: "User not found" },
  },
});

const generator = new OpenApiGeneratorV3(registry.definitions);

export const openApiSpec = generator.generateDocument({
  openapi: "3.0.0",
  info: { title: "Optiwise test setup", version: "1.0.0" },
  servers: [{ url: "http://localhost:3000" }],
});

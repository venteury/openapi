// import express, { Request, Response } from "express";
// import swaggerUi from "swagger-ui-express";
// import { openApiSpec } from "./openapi";
// import { CreateUserSchema, UserResponseSchema } from "./schema/userschema";
// import { z } from "zod";
// import crypto from "crypto";
// import { validate } from "./middleware/validate";

// const app = express();
// app.use(express.json());

// // Serve Swagger UI
// app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

// // In-memory DB
// const users: z.infer<typeof UserResponseSchema>[] = [];

// // Endpoint
// app.post(
//   "/users",
//   validate(CreateUserSchema), // validation of req
//   (req: Request, res: Response) => {
//     let data = req.body; // parsed data

//     const newUser = { id: crypto.randomUUID(), ...data };
//     users.push(newUser);

//     return res.status(201).json(newUser);
//   }
// );

// app.get("users");

// app.listen(3000, () => {
//   console.log("Server running at http://localhost:3000");
//   console.log("Swagger docs at http://localhost:3000/docs");
// });

// ======

// src/index.ts
import express, { Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import { openApiSpec } from "./openapi";
import { validate } from "./middleware/validate";
import {
  UserIdSchema,
  CreateUserSchema,
  UpdateUserSchema,
  UserResponseSchema,
} from "./schema/userschema";
import crypto from "crypto";
const app = express();
app.use(express.json());

// Serve API docs
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

// In memory
let users: Array<{ id: string; name: string; email: string }> = [];

// GET all users
app.get("/users", (req: Request, res: Response) => {
  res.json(users);
});

// GET user by ID
app.get(
  "/users/:id",
  validate(UserIdSchema, "params"),
  (req: Request, res: Response) => {
    const user = users.find((u) => u.id === req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  }
);

// POST create user
app.post(
  "/users",
  validate(CreateUserSchema),
  (req: Request, res: Response) => {
    const newUser = { id: crypto.randomUUID(), ...req.body };
    users.push(newUser);
    res.status(201).json(newUser);
  }
);

// PUT update user
app.put(
  "/users/:id",
  validate(UserIdSchema, "params"),
  validate(UpdateUserSchema),
  (req: Request, res: Response) => {
    const userIndex = users.findIndex((u) => u.id === req.params.id);
    if (userIndex === -1)
      return res.status(404).json({ message: "User not found" });

    users[userIndex] = { ...users[userIndex], ...req.body };
    res.json(users[userIndex]);
  }
);

// DELETE user
app.delete(
  "/users/:id",
  validate(UserIdSchema, "params"),
  (req: Request, res: Response) => {
    const userIndex = users.findIndex((u) => u.id === req.params.id);
    if (userIndex === -1)
      return res.status(404).json({ message: "User not found" });

    users.splice(userIndex, 1);
    res.status(204).send();
  }
);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
  console.log("Swagger docs at http://localhost:3000/docs");
});

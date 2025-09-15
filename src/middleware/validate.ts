// // src/middlewares/validate.ts
// import { ZodObject } from "zod";
// import { Request, Response, NextFunction } from "express";

// export const validate =
//   (schema: ZodObject<any>) =>
//   (req: Request, res: Response, next: NextFunction) => {
//     try {
//       schema.parse(req.body);
//       next();
//     } catch (err: any) {
//       res.status(400).json({
//         message: "Validation error",
//         errors: err.errors,
//       });
//     }
//   };

// src/middlewares/validate.ts
import { ZodObject } from "zod";
import { Request, Response, NextFunction } from "express";

export const validate =
  (schema: ZodObject<any>, source: "body" | "params" | "query" = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req[source]);
      next();
    } catch (err: any) {
      res.status(400).json({ message: "Validation error", errors: err.errors });
    }
  };

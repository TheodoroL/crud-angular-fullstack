// eslint-disable-next-line no-shadow
import type { Request, Response, NextFunction } from "express";
import type { ZodTypeAny } from "zod";

type Source = "body" | "params" | "query";

export function zodValidatorMiddleware (schema: ZodTypeAny, source: Source = "body") {
  return (req: Request, res: Response, next: NextFunction): void => {
    let target;

    switch (source) {
      case "body":
        target = req.body;
        break;
      case "params":
        target = req.params;
        break;
      case "query":
        target = req.query;
        break;
      default:
        target = req.body;
        break;
    }
    const { success, error } = schema.safeParse(target);

    if (!success) {
      res.status(400).json(error.format());

      return;
    }

    next();
  };
}

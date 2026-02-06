import { HttpError } from "../errors/index.js";

export function dataNotFoundValidator(data: any, message: string, statusCode = 404): void {
  if (!data || (Array.isArray(data) && data.length === 0)) throw new HttpError(statusCode, message);
}

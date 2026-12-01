import { AppError } from "../utils/AppError.js";

export function notFound(req, res) {
  res.status(404).json({ error: "Not found." });
}

// Express 5 forwards errors from async handlers here automatically.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err instanceof AppError)
    return res.status(err.status).json({ error: err.message });
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ error: "Invalid JSON." });
  if (err.type === "entity.too.large")
    return res.status(413).json({ error: "Request is too large." });

  console.error(err); // full detail stays in the server logs, never sent to the user
  res.status(500).json({ error: "Something went wrong. Please try again." });
}

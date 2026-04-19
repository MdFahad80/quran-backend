/**
 * Centralized API response helpers.
 * All controllers use these to ensure a consistent response envelope.
 */

const sendSuccess = (res, { statusCode = 200, message = "Success", data = null, meta = null } = {}) => {
  const payload = { success: true, message };
  if (data !== null) payload.data = data;
  if (meta !== null) payload.meta = meta;
  return res.status(statusCode).json(payload);
};

const sendError = (res, { statusCode = 500, message = "Something went wrong", error = null } = {}) => {
  const payload = { success: false, message };
  if (error !== null && process.env.NODE_ENV === "development") payload.error = error;
  return res.status(statusCode).json(payload);
};

module.exports = { sendSuccess, sendError };

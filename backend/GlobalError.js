
const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Internal Server Error";

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    statusCode = 400;

    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(", ");
  }

  // Duplicate Key Error
  else if (err.code === 11000) {
    statusCode = 409;

    const field = Object.keys(
      err.keyPattern || err.keyValue || {}
    )[0] || "Field";

    message = `${field} already exists`;
  }

  // Mongoose Cast Error
  else if (err.name === "CastError") {
    statusCode = 400;

    message =
      err.kind === "ObjectId"
        ? "Invalid ID format"
        : `Invalid value for ${err.path}`;
  }

  // JWT Expired Error
  else if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token has expired";
  }

  // Invalid JWT Error
  else if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token";
  }

  // Multer File Upload Error
  else if (err.name === "MulterError") {
    statusCode = 400;
    message = err.message || "File upload failed";
  }

  // Malformed JSON
  else if (
    err instanceof SyntaxError &&
    err.status === 400 &&
    "body" in err
  ) {
    statusCode = 400;
    message = "Invalid JSON request body";
  }

  // Prevent invalid HTTP status codes
  if (statusCode < 400 || statusCode > 599) {
    statusCode = 500;
  }

  // Log server errors
  if (statusCode >= 500) {
    console.error(err);
  }

  // Hide internal errors in production
  if (statusCode === 500 && process.env.NODE_ENV === "production") {
    message = "Internal Server Error";
  }

  return res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && {
      stack: err.stack,
    }),
  });
};

export default errorHandler;

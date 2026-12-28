const AppError = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode = error.statusCode ?? 500;
  let message = error.message ?? "Internal server error";

  if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid sale ID";
  }

  if (error.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((fieldError) => fieldError.message)
      .join(", ");
  }

  if (statusCode >= 500) {
    console.error(error);
    message = "Internal server error";
  }

  return res.status(statusCode).json({
    status: statusCode >= 500 ? "error" : "fail",
    message,
  });
};

module.exports = AppError;

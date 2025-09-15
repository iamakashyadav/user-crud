console.log("global error handler");
export const globalErrorHandler = (err, req, res, next) => {
    res.status(500).json({
        success: false,
        message: err.message,
        trace: err.stack
    });
}
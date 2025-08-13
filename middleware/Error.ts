import { NextFunction, Request, Response } from "express";
import ErrorHandler from "../utils/ErrorHandler";



export const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    if (err.name === "CastError") {
        const message = `Resource not found: ${err.value}`;
        err = new ErrorHandler(message, 400);
    }
    if (err.code === 11000) {
        const message = `Duplicate field value entered: ${err.keyValue.name}`;
        err = new ErrorHandler(message, 400);
    }
    if (err.name === "JsonWebTokenError") {
        const message = "Invalid token. Please log in again.";
        err = new ErrorHandler(message, 401);
    }
    if (err.name === "TokenExpiredError") {
        const message = "Token has expired. Please log in again.";
        err = new ErrorHandler(message, 401);
    }

    res.status(statusCode).json({
        success: false,
        statusCode: statusCode,
        message: message
    });
};

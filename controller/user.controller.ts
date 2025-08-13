import User, { IUser } from "../models/user.model";
import { Request, Response, NextFunction } from "express";
import jsonwebtoken, { Secret } from "jsonwebtoken";
import { catchAsyncError } from "../middleware/catchAsyncError";
import ErrorHandler from "../utils/ErrorHandler";
require("dotenv").config();

export interface IRegisterUser {
    email: string;
    password: string;
    name: string;
    avatar?: string
}
const registerUser = catchAsyncError(async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password, name, } = req.body;

        const existingUser = await User.findOne({ email });

        if (!existingUser) {
            return next(new ErrorHandler("User already exists", 400));
        }

        const user: IRegisterUser = {
            name, email, password
        }

        const activationToken = createActivationToken(user);

        res.status(201).json({
            success: true,
            activationToken
        });

    } catch (error: any) {
        return next(new ErrorHandler(error.message, 400));
    }

});

interface IActivationToken {
    token: string;
    activationCode: string;
}
export const createActivationToken = (user: any): IActivationToken => {
    const activationCode = Math.floor(1000 + (Math.random() * 9000)).toString();
    const token = jsonwebtoken.sign({ user, activationCode }, process.env.JWT_SECRET as Secret, { expiresIn: "5m" });
    return {
        token,
        activationCode
    };
};

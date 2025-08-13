import express, { Request, Response, NextFunction } from 'express';
import { errorMiddleware } from './middleware/Error';
require('dotenv').config();
export const app = express();

import cors from 'cors';

import cookieParser from 'cookie-parser';
app.use(express.json({ limit: '50mb' }));

app.use(
    cors({ origin: process.env.ORIGIN })
);

app.use(
    cookieParser()
);

app.get('/test', (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({
        success: true,
        message: 'Api is working'
    })
});
app.use((req: Request, res: Response, next: NextFunction) => {
    const err = new Error('Not Found');
    // next(err);
    return res.status(404).json({
        success: false,
        message: err.message
    });
});
app.use(errorMiddleware);
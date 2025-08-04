import express, {Request, Response, NextFunction, Express} from "express";
import {OpenApiService} from './services'
import {config} from "./config";
import {GenerateSequenceInput, generateSequenceSchema} from "./utils";

const OutreachApi = new OpenApiService();

const app: Express = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Valley Outreach AI API is up 🚀",
        timeZone: config.timeZone
    });
});

app.post("/api/generate-sequence", async (req, res, next) => {
    try {
        const input: GenerateSequenceInput = generateSequenceSchema.parse(req.body);

        const sequence = await OutreachApi.generateSequence(input);
        res.status(200).json({
            success: true,
            httpStatusCode: 200,
            message: "Sequence generated successfully",
            data: sequence
        });

    } catch (err: unknown) {
        next(err);
    }
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error("Error:", err);
    res.status(err.code || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
        httpStatusCode: 500,
        errorCode: 'VY_ERR_900'// Custom error code from valley api itself... for client side to handle error moderately
    });
})

export default app;

import {config as dotEnvConfig} from "dotenv";

dotEnvConfig();

import app from "./app";
import {config} from "./config";
import {connectDB} from "./database";


app.listen(config.port, async () => {
    await connectDB();
    console.log(`🚀 Valley Server running on ${config.port}`);
});
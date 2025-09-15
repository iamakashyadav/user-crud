import express from "express";
import { globalErrorHandler } from "./middlewares/globalErrorHandler.js";
import userRoutes from "./routes/users.js";
import { testDatabaseConnection } from "./db/database.js";

console.log("creating express app");
const app = express();

app.use(express.json());

app.use('/users', userRoutes);

app.use(globalErrorHandler);

const port = 3000;


async function connectServer() {
    const testDbCon = await testDatabaseConnection();
    if (testDbCon.success) {
        app.listen(port, err => {
            console.log(`server is running on port ${port}`);
        });
    }
}

connectServer();
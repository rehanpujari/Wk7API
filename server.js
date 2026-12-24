import express from "express";
import { connectDB } from "./db.js";
import tasks from "./routes/tasks.js";
import { logger, notFound, handleError } from "./middleware.js";

const { PORT = 3000, MONGODB_URI } = process.env;

const app = express()
    .use(logger, express.json())
    .get("/", (req, res) => res.send("To-Do API is running"))
    .use("/api/v1/tasks", tasks)
    .use(notFound, handleError);

connectDB(MONGODB_URI)
    .then(() => app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`)))
    .catch((error) => {
        console.error("Startup failed:", error.message);
        process.exit(1);
    });


    
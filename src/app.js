import express from 'express';
import fileUpload from "express-fileupload";
import 'dotenv/config'
import cors from 'cors'
import bodyParser from 'body-parser';
import { connectToMongoDB } from './configurations/mongoose.js';
import { appRouter } from './index.js';

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(fileUpload());


app.use("/api", appRouter);

app.get("/api/testing_server", (req, res, next) => {
    const response = { status: false, data: null, message: "Server is running well", error: null }
    return res.json(response);
});

app.use((req, res, next) => {
    const response = { status: false, data: null, message: "Route not found", error: null }
    return res.status(404).json(response);
})

app.listen(process.env.PORT,async () => {
    connectToMongoDB();
    console.log("Server is working");
})
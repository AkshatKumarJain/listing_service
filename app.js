import express from "express"
import "dotenv/config.js"
import router from "./routes/listing.route.js"
import { connectDB } from "./connection.js";

const app = express();
const port = process.env.PORT || 8001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);
connectDB();

app.listen(port, () => {
    console.log(`The server is running at port: ${port}.`);
})
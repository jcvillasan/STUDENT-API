const express = require("express")
const { connectDB } = require("./db");
const studentRouter = require("./routes/studentRouter")

const app = express();
app.use(express.json());

connectDB();
app.use("/v2/", studentRouter)

app.listen(3002, () => {
    console.log(`Student API v2 running on port 3002...`);
});
const express = require("express");
const { connectDB } = require("./db");
const studentRouter = require("./routes/studentRouter")
    
const app = express();
connectDB();

app.use(express.json());
app.use("/v2/", studentRouter);

app.listen(3003, () => {
    console.log("Student API running on port 3003...")
});
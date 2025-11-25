import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import open from "open";
dotenv.config();

//initialize express app
const app = express();
const PORT = process.env.PORT;

//checking if working it api
app.get("/", (req, res) => {
  res.send("this API is nagana");
});

// pag gamit han routes
app.use("/api", userRoutes);

// pag gamit it port 3000
app.listen(PORT, () => { 
console.log(`Server is running on port localhost:${PORT}`);
open(`http://localhost:${PORT}`);
});

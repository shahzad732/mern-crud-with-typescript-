import express  from "express";
import { Request, Response } from "express";  
const app = express();
app.use(express.json());

app.get("/api/user", (req: Request, res: Response) => {
  res.status(200).json({ 
    message: "Get all Users" });
});
export default app;
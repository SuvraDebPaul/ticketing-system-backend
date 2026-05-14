import express, {
  type Application,
  type Request,
  type Response,
} from "express";

const app: Application = express();

app.use(express.json());

app.get("/api", (req: Request, res: Response) => {
  res.send("Property Maintanence Ticketing API is Running");
});

export default app;

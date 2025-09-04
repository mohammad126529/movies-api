import express from "express";
import morgan from "morgan";
import { initDB } from "./utils/db.js";
import authRouter from "./routes/auth.routes.js";
import moviesRouter from "./routes/movies.routes.js";
import reviewsRouter from "./routes/reviews.routes.js";
import WatchlistRouter from "./routes/watchlist.routes.js";
import { createDefaultAdmin } from "./utils/admin.js";

initDB().then(() => {
  createDefaultAdmin();
});

const app = express();
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "welcome to the Movie API" });
});

app.use("/api/auth", authRouter);
app.use("/api/movies", moviesRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/watchlist", WatchlistRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: "Somthing went wrong" });
});

console.log(process.env.PORT);
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

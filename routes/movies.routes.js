import express from "express";
import * as moviesController from "../controllers/movies.controller.js";
import { asyncHandler } from "../utils/helpers.js";
import { authenticateUser } from "../middelwares/auth.middleware.js";
import { authanticateAdmin } from "../middelwares/admin.middleware.js";

const router = express.Router();

router.get("/", asyncHandler(moviesController.getMovies));
router.get("/:id", asyncHandler(moviesController.getMovie));

router.post(
  "/",
  authenticateUser,
  asyncHandler(authanticateAdmin),
  asyncHandler(moviesController.createMovie)
);

router.put(
  "/:id",
  authenticateUser,
  asyncHandler(authanticateAdmin),
  asyncHandler(moviesController.updateMovie)
);

router.delete(
  "/:id",
  authenticateUser,
  asyncHandler(authanticateAdmin),
  asyncHandler(moviesController.deleteMovie)
);

export default router;

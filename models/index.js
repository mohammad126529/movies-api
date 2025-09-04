import { User } from "./users.model.js";
import { Movie } from "./movies.model.js";
import { Review } from "./reviews.modle.js";
import { WatchList } from "./watchlist.modle.js";

const models = {
  User,
  Movie,
  Review,
  WatchList,
};

Object.keys(models).forEach((modelName) => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

export { User, Movie, Review, WatchList };

import { movieApi } from "@/core/api/movie-api";
import { MoviesDBResponse } from "@/infrastructure/interfaces/moviedb-response.interface";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const nowPlayingAction = async () => {
  try {
    const { data } = await movieApi.get<MoviesDBResponse>("/now_playing");
    const movies = data.results.map(MovieMapper.fromTheMovieDBToMovie);
    return movies;
  } catch (error) {
    console.error(error);
    throw "Cannot load now playing movies";
  }
};

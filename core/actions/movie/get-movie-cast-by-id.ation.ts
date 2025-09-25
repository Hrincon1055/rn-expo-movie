import { movieApi } from "@/core/api/movie-api";
import { MovieDBCreditsResponse } from "@/infrastructure/interfaces/moviedb-credits.response.interface";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const getMovieCastByIdAction = async (id: number | string) => {
  try {
    const { data } = await movieApi.get<MovieDBCreditsResponse>(`/${id}/credits`);
    return data.cast.map(MovieMapper.fromMovieDBCastToEntity);
  } catch (error) {
    console.error(error);
    throw "Cannot load movie";
  }
};

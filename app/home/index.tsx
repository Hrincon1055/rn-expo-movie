import MainSlidesShow from "@/presentation/components/movies/MainSlidesShow";
import MovieHolrizontalList from "@/presentation/components/movies/MovieHolrizontalList";
import { useMovies } from "@/presentation/hooks/useMovies";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

const HomeScreen = () => {
  const { nowPlayingQuery, popularQuery, topRatedQuery, upcomingQuery } =
    useMovies();
  if (nowPlayingQuery.isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator color="purple" size={30} />
      </View>
    );
  }
  return (
    <ScrollView contentContainerClassName="pb-10">
      <View className="mt-2">
        <Text className="text-3xl font-bold px-4 mb-2">MoviesApp</Text>
        <MainSlidesShow movies={nowPlayingQuery.data ?? []} />
        <MovieHolrizontalList
          className="mb-4"
          movies={popularQuery.data ?? []}
          title="Peliculas populares"
        />
        <MovieHolrizontalList
          className="mb-4"
          movies={topRatedQuery.data?.pages.flat() ?? []}
          title="Mejor calificadas"
          loadNextPage={topRatedQuery.fetchNextPage}
        />
        <MovieHolrizontalList
          className="mb-4"
          movies={upcomingQuery.data ?? []}
          title="Próximamente en cines"
        />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;

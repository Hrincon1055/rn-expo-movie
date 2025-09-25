import { Movie } from "@/infrastructure/interfaces/movie.interface";
import React, { useEffect, useRef } from "react";
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Text,
  View,
} from "react-native";
import MoviePoster from "./MoviePoster";
interface Props {
  title?: string;
  movies: Movie[];
  className?: string;
  loadNextPage?: () => void;
}
const MovieHolrizontalList = ({ title, movies, className, loadNextPage }: Props) => {
  const isloading = useRef(false);
  useEffect(() => {
    setTimeout(() => {
      isloading.current = false;
    }, 200);
  }, [movies]);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isloading.current) return;
    const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;
    const isEndReached =
      contentOffset.x + layoutMeasurement.width + 200 >= contentSize.width;
    if (!isEndReached) return;
    isloading.current = true;
    loadNextPage && loadNextPage();
  };
  return (
    <View className={`${className}`}>
      {title && <Text className="text-2xl font-light px-4 mb-2">{title}</Text>}
      <FlatList
        horizontal={true}
        data={movies}
        keyExtractor={(item, i) => `${item.id}-${i}`}
        renderItem={({ item }) => (
          <MoviePoster id={item.id} poster={item.poster} smallPoster={true} />
        )}
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
      />
    </View>
  );
};

export default MovieHolrizontalList;

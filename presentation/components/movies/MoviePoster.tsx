import { router } from "expo-router";
import React from "react";
import { Image, Pressable } from "react-native";
interface Props {
  id: number;
  poster: string;
  smallPoster?: boolean;
  className?: string;
}
const MoviePoster = ({ id, poster, smallPoster = false, className }: Props) => {
  return (
    <Pressable
      className={`active:opacity-90  ${className}`}
      onPress={() => router.push(`/movie/${id}`)}>
      <Image
        source={{ uri: poster }}
        className="shadow-lg rounded-2xl w-full h-full ml-2"
        style={{ width: smallPoster ? 130 : 160, height: smallPoster ? 200 : 250 }}
        resizeMode="cover"
      />
    </Pressable>
  );
};

export default MoviePoster;

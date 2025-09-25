import { Cast } from "@/infrastructure/interfaces/cast.interface";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { ActorCard } from "./ActorCast";
interface Props {
  cast: Cast[];
}
const MovieCast = ({ cast }: Props) => {
  return (
    <View className="mt-5">
      <Text className="font-bold text-2xl px-5">Actores</Text>
      <FlatList
        data={cast}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        renderItem={({ item }) => <ActorCard actor={item} />}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default MovieCast;

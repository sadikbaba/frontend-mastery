import { Text, View } from "react-native";
import {useLocalSearchParams} from "expo-router";

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();

  return (
    <View>
      <Text>Details Screen for item with ID: {id}</Text>
    </View>
  );
}
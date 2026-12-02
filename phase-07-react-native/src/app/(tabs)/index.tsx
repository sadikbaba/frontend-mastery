import { Text, View } from "react-native";
import {Button} from "react-native";
import {useRouter} from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View>
      <Text>Home Screen</Text>
      <Button
        title="Go to Details"
        onPress={() => router.push("/details/123")}
      />
    </View>
  );
} 


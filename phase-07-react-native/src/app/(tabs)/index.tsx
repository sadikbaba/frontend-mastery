import { Text, View, Platform, Button } from "react-native";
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
      <Text>Platform: {Platform.OS}</Text>
      <Text>Platform Color: {platformColor}</Text>
    </View>
  );
} 


const platformColor = Platform.select({
  ios: "blue",
  android: "green",
  default: "gray",
});
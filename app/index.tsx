import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={style.container}>
      <Text style={style.content}>
        This is the darty hand on the React native with expo cli tools. Go Ahead
      </Text>

      <Link href={"/about"}>About Page</Link>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    fontSize: 20,
  }
});

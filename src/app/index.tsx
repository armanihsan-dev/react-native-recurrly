import { Text, View, StyleSheet } from "react-native";
import {Link} from "expo-router";

export default function Index() {
  return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-xl font-bold text-success">
          Welcome to Nativewind!
        </Text>
          <Link href={'/onboarding'} className={'mt-2  bg-primary text-white rounded-2xl p-3'}>Onboarding</Link>
          <Link href={'/(auth)/signup'} className={'mt-2  bg-primary text-white rounded-2xl p-3'}>Signup</Link>
          <Link href={'/(auth)/signin'} className={'mt-2  bg-primary text-white rounded-2xl p-3'}>Signin</Link>
          
          <Link href={{pathname:'/(tabs)/subscriptions/[id]', params: {id: 'spotify'}}} className={'mt-2  bg-primary text-white rounded-2xl p-3'}>Spotify</Link>
          <Link href={{pathname:'/(tabs)/subscriptions/[id]', params: {id: 'claude'}}} className={'mt-2  bg-primary text-white rounded-2xl p-3'}>claude</Link>
      </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

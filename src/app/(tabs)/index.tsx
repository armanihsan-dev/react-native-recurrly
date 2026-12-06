import { Text, View, StyleSheet } from "react-native";
import {Link} from "expo-router";

import {styled} from 'nativewind'
import {SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView)


export default function Index() {
  return (
      <SafeAreaView className={'flex-1 bg-background p-5'}>
        <Text className="text-4xl font-sans-bold">Home - garden</Text>
        <Text className="text-4xl font-sans-bold">Home</Text>

          <Link href={'/onboarding'} className={'mt-2  bg-primary text-white rounded-2xl p-3 font-sans-extrabold'}>Onboarding</Link>
          <Link href={'/(auth)/signup'} className={'mt-2  bg-primary text-white rounded-2xl p-3 font-sans-medium'}>Signup</Link>
          <Link href={'/(auth)/signin'} className={'mt-2  bg-primary text-white rounded-2xl p-3 font-sans-medium'}>Signin</Link>

        <Link href={'/subscriptions'} className={'mt-2  bg-primary text-white rounded-2xl p-3 font-sans-medium'}>Subscription</Link>
          <Link href={{pathname:'/subscriptions/[id]', params: {id: 'spotify'}}} className={'mt-2  bg-primary text-white rounded-2xl p-3 font-sans-medium'}>Spotify</Link>
          <Link href={{pathname:'/subscriptions/[id]', params: {id: 'claude'}}} className={'mt-2  bg-primary text-white rounded-2xl p-3 font-sans-medium'}>claude</Link>
      </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

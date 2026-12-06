import { Stack } from "expo-router";
import '@/global.css';
import { useEffect } from 'react';
import { useFonts } from 'expo-font';

export default function RootLayout() {
  const [, fontError] = useFonts({
    'DM-Sans-Regular': 'https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAopxhTg.ttf',
    'DM-Sans-Medium': 'https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAkJxhTg.ttf',
    'DM-Sans-SemiBold': 'https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAfJthTg.ttf',
    'DM-Sans-Bold': 'https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwARZthTg.ttf',
    'DM-Sans-ExtraBold': 'https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAIpthTg.ttf',
  });

  useEffect(() => {
    if (fontError) {
      console.error('Failed to load DM-Sans fonts:', fontError);
    }
  }, [fontError]);

  return <Stack screenOptions={{ headerShown: false }} />;
}
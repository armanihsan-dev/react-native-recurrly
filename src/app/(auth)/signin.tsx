import {View, Text} from 'react-native'
import React from 'react'
import {Link} from "expo-router";

const Signin = () => {
    return (
        <View>
            <Text className="font-outfit">Signin</Text>
            <Link href={"/(auth)/signup"} className="font-outfit-medium">Don't have an account? Signup</Link>
        </View>
    )
}
export default Signin

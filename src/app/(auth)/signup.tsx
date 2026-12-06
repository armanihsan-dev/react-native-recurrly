import {View, Text} from 'react-native'
import React from 'react'
import {Link} from "expo-router";

const Signup = () => {
    return (
        <View>
            <Text className="font-outfit">Signup</Text>
            <Link href="/(auth)/signin" className={"text-blue-500 font-outfit-medium"}>Already have an account? Login</Link>
        </View>
    )
}
export default Signup

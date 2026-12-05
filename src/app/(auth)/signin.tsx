import {View, Text} from 'react-native'
import React from 'react'
import {Link} from "expo-router";

const Signin = () => {
    return (
        <View>
            <Text>Signin</Text>
            <Link href={"/(auth)/signup"}>Don't have an account? Signup</Link>
        </View>
    )
}
export default Signin

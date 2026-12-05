import {View, Text} from 'react-native'
import React from 'react'
import {Link, useLocalSearchParams} from "expo-router";

const SubscriptionDetails = () => {
    const {id} = useLocalSearchParams<{id:string}>();
    return (
        <View>
            <Text>SubscriptionDetails</Text>
            <Text>For ID : {id}</Text>
        </View>
    )
}
export default SubscriptionDetails

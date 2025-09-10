import React from 'react'
import { Text, View } from 'react-native'
import {useLocalSearchParams} from "expo-router";
//rnfe to create react native functional export comp
//this comp related to property details
const Property = () => {
    const {id}=useLocalSearchParams();
    return (
        <View>
            <Text>Property {id}</Text>
        </View>
    )
}

export default Property
import React from 'react'
import { Image, ScrollView, Text } from 'react-native'
import { } from 'react-native-reanimated/lib/typescript/Animated'
import { SafeAreaView } from 'react-native-safe-area-context'
 //rnfe to create react native functional export comp
const SignIn = () => {
  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 16 }}>
        {/* Example image - replace with your asset */}
        <Image source={require('../assets/images/onboarding.png')} style={{ width: 120, height: 120, alignSelf: 'center', marginBottom: 20 }} />

        <Text style={{ fontSize: 18, fontWeight: '600', textAlign: 'center' }}>Sign In</Text>

      </ScrollView>
    </SafeAreaView>
  ) 
}

export default SignIn
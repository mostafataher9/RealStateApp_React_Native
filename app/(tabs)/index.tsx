import { Link } from "expo-router";
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
    return (
        <View style={styles.container}>
           <Text style={styles.title}>Real Estate App</Text>
           
           <Link href="../sign-in" style={styles.link}>
               <Text style={styles.linkText}>Sign In</Text>
           </Link>
           
           <Link href="./explore" style={styles.link}> 
               <Text style={styles.linkText}>Explore</Text>
           </Link>
           {/*
          To use `const {id} = useLocalSearchParams();` in your component, you need to make sure that your navigation link passes the id as a route parameter. In your index.js, the <Link> should be constructed so that it includes the id in the URL.
           */}
           <Link href="../properties/${id}" style={styles.link}> 
               <Text style={styles.linkText}>Property</Text>
           </Link>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
    },
    link: {
        marginVertical: 10,
        padding: 15,
        backgroundColor: '#007AFF',
        borderRadius: 8,
        minWidth: 200,
        alignItems: 'center',
    },
    linkText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});


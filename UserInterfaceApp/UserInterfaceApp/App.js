import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
return (
<View style={styles.container}>
<Text style={styles.heading}>Welcome to My App</Text>
<Text style={styles.subheading}>Your purple-powered homepage ✨</Text>
<Text style={styles.bodyText}>
This is the home screen. Enjoy exploring! 💜
</Text>
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: '#800080', // purple background
alignItems: 'center',
justifyContent: 'center',
padding: 20,
},
heading: {
fontSize: 28,
fontWeight: 'bold',
color: '#fff', // white text
marginBottom: 10,
},
subheading: {
fontSize: 18,
color: '#f3e5f5', // light lavender text
marginBottom: 20,
},
bodyText: {
fontSize: 16,
color: '#fff',
textAlign: 'center',
},
});

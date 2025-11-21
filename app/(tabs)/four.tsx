import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { app } from '../../FirebaseConfig';

export default function TabFourScreen() {
  const [functionResult, setFunctionResult] = useState('');

  

  return (
    <SafeAreaView style={[styles.safeArea, {backgroundColor:'#041729ff'}]}>
      <View style={styles.container}>
        <Text style={styles.title}>Contact us</Text>
        <Text style={styles.text}>Phone:</Text>
        <Text style={styles.text}>02020202</Text>
        <Text style={styles.text}>Email:</Text>
        <Text style={styles.text}>Jere.kause@laurea.fi</Text> 
        <Text style={styles.text}>Markus.Laine@laurea.fi</Text> 
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginBottom: -40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#FFA726'
  },
  button: {
    padding: 10,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#875cc0ff',
    shadowColor: '#875cc0ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 5,
    marginLeft: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  text: {
    color: '#FFA726',
    fontSize: 18, 
    fontWeight: '600', 
    margin: 20,
  }
});
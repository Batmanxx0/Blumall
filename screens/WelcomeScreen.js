import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Floating bluish circles */}
      <View style={[styles.circle, styles.circle1]} />
      <View style={[styles.circle, styles.circle2]} />
      <View style={[styles.circle, styles.circle3]} />

      {/* Centered home image */}
      <View style={styles.imageContainer}>
        <Image source={require('../assets/home.png')} style={styles.bagImage} resizeMode="contain" />
      </View>

      {/* App name */}
      <Text style={styles.appName}>blumall</Text>

      {/* Get Started button */}
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const CIRCLE_SIZE = width * 0.4;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6DB3C8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: height * 0.35,
    width: width,
    zIndex: 2,
  },
  bagImage: {
    width: width * 0.5,
    height: height * 0.3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  appName: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 24,
    letterSpacing: 2,
    textShadowColor: '#4A90A4',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  button: {
    position: 'absolute',
    bottom: 48,
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 32,
    paddingVertical: 16,
    paddingHorizontal: 48,
    shadowColor: '#4A90A4',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  buttonText: {
    color: '#6DB3C8',
    fontWeight: 'bold',
    fontSize: 20,
    letterSpacing: 1,
  },
  circle: {
    position: 'absolute',
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: 'rgba(106,179,200,0.25)',
    zIndex: 1,
  },
  circle1: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    top: height * 0.18,
    left: width * 0.15,
  },
  circle2: {
    width: CIRCLE_SIZE * 0.7,
    height: CIRCLE_SIZE * 0.7,
    top: height * 0.55,
    right: width * 0.1,
  },
  circle3: {
    width: CIRCLE_SIZE * 0.5,
    height: CIRCLE_SIZE * 0.5,
    top: height * 0.35,
    left: width * 0.65,
  },
});

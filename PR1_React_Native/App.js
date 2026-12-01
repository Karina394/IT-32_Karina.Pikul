import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  Alert
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Мій перший мобільний застосунок
      </Text>

      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600'
        }}
        style={styles.image}
      />

      <Text style={styles.name}>Карина Пікуль</Text>

      <Text style={styles.group}>Група ІТ-32</Text>

      <Text style={styles.description}>
        Це мій перший мобільний застосунок,
        створений за допомогою React Native та Expo.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Вітаю!',
            'Ви створили свій перший застосунок!'
          )
        }
      >
        <Text style={styles.buttonText}>Привітатися</Text>
      </Pressable>

      <Pressable
        style={styles.secondButton}
        onPress={() =>
          Alert.alert(
            'Про застосунок',
            'Цей застосунок створено для практичної роботи №1 з React Native.'
          )
        }
      >
        <Text style={styles.buttonText}>Про застосунок</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EEFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#263A70',
    textAlign: 'center',
    marginBottom: 25,
  },

  image: {
    width: 200,
    height: 140,
    borderRadius: 20,
    marginBottom: 20,
  },

  name: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#493B91',
    marginBottom: 8,
  },

  group: {
    fontSize: 18,
    color: '#526FE5',
    marginBottom: 15,
  },

  description: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
    marginBottom: 25,
  },

  button: {
    backgroundColor: '#526FE5',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },

  secondButton: {
    backgroundColor: '#7653A8',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

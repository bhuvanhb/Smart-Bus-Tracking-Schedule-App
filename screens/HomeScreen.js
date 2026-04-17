import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Text style={styles.icon}>
        🚌
      </Text>

      <Text style={styles.title}>
        SmartBus Tracking System
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Routing")}
      >
        <Text style={styles.buttonText}>
          View Bus Routes
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  icon: {
    fontSize: 80,
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },

  button: {
    backgroundColor: "#0288d1",
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

});
import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

export default function TrackingScreen({ route }) {

  const { busNumber } = route.params;

  // Average bus speed (km/h)
  const speed = 40;

  // Stops with distances (km from start)
  const busStops = {

    "321G": [
      { stop: "Majestic", distance: 0 },
      { stop: "KR Market", distance: 3 },
      { stop: "Tin Factory", distance: 7 },
      { stop: "Whitefield", distance: 15 }
    ],

    "500A": [
      { stop: "Silk Board", distance: 0 },
      { stop: "BTM Layout", distance: 4 },
      { stop: "Hebbal", distance: 12 }
    ],

    "201": [
      { stop: "Electronic City", distance: 0 },
      { stop: "Bommanahalli", distance: 5 },
      { stop: "City Center", distance: 14 }
    ]

  };

  const stops = busStops[busNumber];

  // Function to calculate ETA
  const calculateETA = (distance) => {

    const timeHours = distance / speed;
    const timeMinutes = Math.round(timeHours * 60);

    return timeMinutes + " mins";
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        🚌 Bus {busNumber} ETA
      </Text>

      <FlatList
        data={stops}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.stop}>
              📍 {item.stop}
            </Text>

            <Text style={styles.eta}>
              ETA: {calculateETA(item.distance)}
            </Text>

          </View>

        )}
        keyExtractor={(item, index) => index.toString()}
      />

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#f5f5f5",
    padding: 12,
    marginBottom: 8,
    borderRadius: 10,
  },

  stop: {
    fontSize: 18,
    fontWeight: "bold",
  },

  eta: {
    marginTop: 5,
    color: "#0288d1",
    fontWeight: "bold",
  },

});
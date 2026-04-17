import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity
} from "react-native";

export default function RoutingScreen({ navigation }) {

  const busRoutes = [

    {
      id: "1",
      busNumber: "321G",
      route: "Majestic → Whitefield"
    },

    {
      id: "2",
      busNumber: "500A",
      route: "Silk Board → Hebbal"
    },

    {
      id: "3",
      busNumber: "201",
      route: "Electronic City → City Center"
    }

  ];

  const renderItem = ({ item }) => (

    <View style={styles.card}>

      <Text style={styles.bus}>
        🚌 Bus {item.busNumber}
      </Text>

      <Text style={styles.route}>
        Route: {item.route}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate("Tracking", {
            busNumber: item.busNumber
          })
        }
      >

        <Text style={styles.buttonText}>
          View Stops
        </Text>

      </TouchableOpacity>

    </View>

  );

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Available Bus Routes
      </Text>

      <FlatList
        data={busRoutes}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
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
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#f5f5f5",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },

  bus: {
    fontSize: 18,
    fontWeight: "bold",
  },

  route: {
    marginTop: 5,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#0288d1",
    padding: 10,
    borderRadius: 8,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },

});
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { clientDb } from "@/lib/clientDb";

const Index = () => {
  const handleLogout = async () => {
    try {
      await clientDb.auth.signOut();
    } catch (error) {
      console.log("Logout Error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text>Index Screen</Text>

      <TouchableOpacity
        onPress={handleLogout}
        style={styles.btn}
      >
        <Text>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  btn: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#999",
    borderRadius: 12,
  },
});

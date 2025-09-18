import React from "react";
import {
  View,
  StyleSheet,
} from "react-native";


const Setting = ({ navigation }: any) => {

  return (
    <View style={styles.container}>
      <View style={styles.header}>
      </View>


    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#ffffff" },
  header: {
    flexDirection: "row",
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "space-between",
  },
  
});
export default Setting;

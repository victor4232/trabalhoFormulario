import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: "#0d1b2a",
  },

  empty: {
    color: "#e0e1dd",
    marginTop: 20,
    fontSize: 16,
    textAlign: "center",
  },

  button: {
    backgroundColor: "#1b6ca8",
    padding: 15,
    borderRadius: 12,
    marginTop: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },

  buttonText: {
    color: "#e0e1dd",
    fontSize: 18,
    fontWeight: "bold",
  },
});

import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: "#0d1b2a",
  },

  input: {
    backgroundColor: "#1b263b",
    padding: 14,
    borderRadius: 10,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#415a77",
    color: "#e0e1dd",
  },

  button: {
    backgroundColor: "#1b6ca8",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },

  buttonText: {
    color: "#e0e1dd",
    fontWeight: "bold",
    fontSize: 18,
  },
});

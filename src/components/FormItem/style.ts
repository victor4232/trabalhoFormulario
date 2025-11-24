import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    backgroundColor: "#0d1b2a",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  content: {
    flex: 1,
  },

  name: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#e0e1dd",
    marginBottom: 6,
  },

  label: {
    color: "#c8d1d9",
    fontSize: 14,
  },

  deleteButton: {
    backgroundColor: "#b51212",
    width: 50,
    height: "100%",

    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,

    alignItems: "center",
    justifyContent: "center",
    marginLeft: 14,
  },

  deleteText: {
    color: "#fff",
    fontSize: 20,
  },
});

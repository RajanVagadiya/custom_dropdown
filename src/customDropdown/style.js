import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  selector: {
    height: 48,
    width: "90%",
    alignSelf: "center",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  overlay: {
    flex: 1,
    backgroundColor: "transparent",
  },

  dropdownContainer: {
    position: "absolute",
    borderWidth: 1,
    borderRadius: 12,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  searchWrapper: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EAECF0",
  },

  searchInput: {
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D0D5DD",
    paddingVertical: 0,
    paddingHorizontal: 12,
    fontSize: 14,
  },

  item: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  icon: {
    marginLeft: 8,
  },
});

export default styles;

import { useRef, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import styles from "./style";

const CustomDropdown = ({
  data = [],
  placeholder = "Select item",
  dropdownHeight = 200,
  onSelect,

  // 🔹 Customization props
  containerBackground = "#FFFFFF",
  selectedItemBackground = "#F2F4F7",
  borderColor = "#D0D5DD",
  textColor = "#344054",
  selectedTextColor = "#101828",
  fontSize = 10,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState(data);
  const [layout, setLayout] = useState(null);

  const dropdownRef = useRef(null);

  /* ---------- Open Dropdown ---------- */
  const openDropdown = () => {
    dropdownRef.current.measureInWindow((x, y, width, height) => {
      setLayout({ x, y, width, height });
      setIsOpen(true);
    });
  };

  /* ---------- Search ---------- */
  const handleSearch = (text) => {
    setSearchText(text);
    if (!text) {
      setFilteredData(data);
    } else {
      setFilteredData(
        data.filter((item) => item.toLowerCase().includes(text.toLowerCase())),
      );
    }
  };

  /* ---------- Select ---------- */
  const handleSelect = (item) => {
    setSelectedValue(item);
    setIsOpen(false);
    setSearchText("");
    setFilteredData(data);
    onSelect?.(item);
  };

  /* ---------- Dropdown UI ---------- */
  const DropdownContent = () => (
    <View
      style={[
        styles.dropdownContainer,
        {
          backgroundColor: containerBackground,
          borderColor,
          top: layout.y + layout.height + 4,
          left: layout.x,
          width: layout.width,
          height: dropdownHeight,
        },
      ]}
    >
      {/* Search */}
      <View style={styles.searchWrapper}>
        <TextInput
          placeholder="Search"
          value={searchText}
          onChangeText={handleSearch}
          style={[styles.searchInput, { color: textColor }]}
          placeholderTextColor="#98A2B3"
        />
      </View>

      {/* List */}
      <FlatList
        data={filteredData}
        keyExtractor={(item, index) => index.toString()}
        keyboardShouldPersistTaps="always"
        renderItem={({ item }) => {
          const isSelected = item === selectedValue;

          return (
            <TouchableOpacity
              onPress={() => handleSelect(item)}
              style={[
                styles.item,
                isSelected && { backgroundColor: selectedItemBackground },
              ]}
            >
              <Text
                style={{
                  fontSize,
                  color: isSelected ? selectedTextColor : textColor,
                  fontWeight: isSelected ? "600" : "400",
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );

  /* ---------- Render ---------- */
  return (
    <View>
      {/* Dropdown field */}
      <TouchableOpacity
        ref={dropdownRef}
        style={[
          styles.selector,
          { borderColor, backgroundColor: containerBackground },
        ]}
        onPress={openDropdown}
      >
        <Text style={{ color: textColor, fontSize }}>
          {selectedValue || placeholder}
        </Text>
      </TouchableOpacity>

      {/* Modal */}
      <Modal transparent visible={isOpen} animationType="none">
        <View style={styles.overlay}>
          {/* Backdrop */}
          <Pressable
            // style={StyleSheet.absoluteFill}
            onPress={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          {layout && (
            <View
              style={[
                styles.dropdownContainer,
                {
                  backgroundColor: containerBackground,
                  borderColor,
                  top: layout.y + layout.height + 4,
                  left: layout.x,
                  width: layout.width,
                  maxHeight: dropdownHeight, // IMPORTANT
                },
              ]}
            >
              {/* Search */}
              <View style={styles.searchWrapper}>
                <TextInput
                  autoFocus
                  value={searchText}
                  onChangeText={handleSearch}
                  placeholder="Search"
                  placeholderTextColor="#98A2B3"
                  style={[styles.searchInput, { color: textColor }]}
                />
              </View>

              {/* List */}
              <FlatList
                data={filteredData}
                keyExtractor={(item, index) => index.toString()}
                keyboardShouldPersistTaps="always"
                renderItem={({ item }) => {
                  const isSelected = item === selectedValue;

                  return (
                    <TouchableOpacity
                      onPress={() => handleSelect(item)}
                      style={[
                        styles.item,
                        isSelected && {
                          backgroundColor: selectedItemBackground,
                        },
                      ]}
                    >
                      <Text
                        style={{
                          fontSize,
                          color: isSelected ? selectedTextColor : textColor,
                          fontWeight: isSelected ? "600" : "400",
                        }}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
                ListEmptyComponent={
                  <Text style={{ padding: 12, color: "#98A2B3" }}>
                    No results found
                  </Text>
                }
              />
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
};

export default CustomDropdown;

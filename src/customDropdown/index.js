import { useRef, useState, useEffect } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./style";

const CustomDropdown = ({
  data = [],
  placeholder = "Select item",
  height: propHeight,
  dropdownHeight = 200,
  value, // Controlled value
  onSelect,
  search = true, // Search toggle

  // 🔹 Customization props
  containerBackground = "#FFFFFF",
  selectedItemBackground = "#F2F4F7",
  borderColor = "#D0D5DD",
  textColor = "#344054",
  selectedTextColor = "#101828",
  fontSize = 14,
}) => {
  const finalHeight = propHeight || dropdownHeight;
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value || "");
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState(data);
  const [layout, setLayout] = useState(null);

  const dropdownRef = useRef(null);

  // Animation Values
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current; // For icon rotation

  // Sync internal state with controlled value
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  useEffect(() => {
    setFilteredData(data);
  }, [data]);

  // Handle Animation
  useEffect(() => {
    if (isOpen) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        }),
        Animated.timing(rotateAnim, {
          toValue: 1, // 180 degrees
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Reset rotation when closed
      Animated.timing(rotateAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [isOpen, opacity, rotateAnim, scale]);

  /* ---------- Open Dropdown ---------- */
  const openDropdown = () => {
    dropdownRef.current.measureInWindow((x, y, width, height) => {
      setLayout({ x, y, width, height });
      setIsOpen(true);
      // Reset animation values before opening
      opacity.setValue(0);
      scale.setValue(0.95);
    });
  };

  const closeDropdown = () => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
        easing: Easing.in(Easing.ease),
      }),
      Animated.timing(scale, {
        toValue: 0.95,
        duration: 150,
        useNativeDriver: true,
        easing: Easing.in(Easing.ease),
      }),
    ]).start(() => {
      setIsOpen(false);
    });
  };

  /* ---------- Search ---------- */
  const handleSearch = (text) => {
    setSearchText(text);
    if (!text) {
      setFilteredData(data);
    } else {
      setFilteredData(
        data.filter((item) => {
          const itemStr = String(item).toLowerCase();
          return itemStr.includes(text.toLowerCase());
        })
      );
    }
  };

  /* ---------- Select ---------- */
  const handleSelect = (item) => {
    if (value === undefined) {
      setSelectedValue(item);
    }
    // setIsOpen(false); // We want to animate close
    closeDropdown();
    setSearchText("");
    setFilteredData(data);
    onSelect?.(item);
  };

  // Icon rotation interpolation
  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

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
        onPress={isOpen ? closeDropdown : openDropdown}
      >
        <Text style={{ color: textColor, fontSize, flex: 1 }} numberOfLines={1}>
          {selectedValue || placeholder}
        </Text>
        <Animated.View style={{ transform: [{ rotate }] }}>
          <Ionicons
            name="chevron-down"
            size={20}
            color={textColor}
            style={styles.icon}
          />
        </Animated.View>
      </TouchableOpacity>

      {/* Modal */}
      <Modal transparent visible={isOpen} animationType="none">
        <View style={styles.overlay}>
          {/* Backdrop */}
          <Pressable style={StyleSheet.absoluteFill} onPress={closeDropdown} />

          {/* Dropdown */}
          {layout && (
            <Animated.View
              style={[
                styles.dropdownContainer,
                {
                  backgroundColor: containerBackground,
                  borderColor,
                  top: layout.y + layout.height + 4,
                  left: layout.x,
                  width: layout.width,
                  maxHeight: finalHeight,
                  opacity,
                  transform: [{ scale }],
                },
              ]}
            >
              {/* Search */}
              {search && (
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
              )}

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
            </Animated.View>
          )}
        </View>
      </Modal>
    </View>
  );
};

export default CustomDropdown;

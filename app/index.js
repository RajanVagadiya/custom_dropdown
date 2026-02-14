import CustomDropdown from "../src/customDropdown";

export default function Index() {
  return (
    <CustomDropdown
      data={["India", "USA", "UK"]}
      placeholder="Select Country"
      height={250}
      onSelect={(value) => console.log(value)}
    />
  );
}

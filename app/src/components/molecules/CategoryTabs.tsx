import { Pressable, ScrollView } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { categories } from "../../constants/categories";
import {
  selectCategory,
  setCategory,
} from "../../redux/modules/category/slice";
import { radius, spacing, touch, useTheme } from "../../theme";
import AppText from "../atoms/AppText";

const CategoryTabs = () => {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const selected = useSelector(selectCategory);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      accessibilityRole="tablist"
      style={{ flexGrow: 0 }}
      contentContainerStyle={{ paddingHorizontal: spacing.lg - spacing.md }}
    >
      {categories.map(({ name, path }) => {
        const isSelected = path === selected;
        return (
          <Pressable
            key={path}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            onPress={() => dispatch(setCategory(path))}
            style={{
              minHeight: touch,
              justifyContent: "center",
              paddingHorizontal: spacing.md,
              borderRadius: radius.full,
              backgroundColor: isSelected ? colors.selected : undefined,
            }}
          >
            <AppText
              variant="label"
              color={isSelected ? "onSelected" : "muted"}
            >
              {name}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

export default CategoryTabs;

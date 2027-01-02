import { useRef } from "react";
import { Pressable, ScrollView } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { CategoryPath, categories } from "../../constants/categories";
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

  // On narrow phones the chosen tab can start outside the screen.
  const scroller = useRef<ScrollView>(null);
  const positions = useRef<Partial<Record<CategoryPath, number>>>({});
  const reveal = (path: CategoryPath) =>
    scroller.current?.scrollTo({
      x: (positions.current[path] ?? 0) - spacing.xxl,
      animated: false,
    });

  return (
    <ScrollView
      ref={scroller}
      onContentSizeChange={() => reveal(selected)}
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
            onLayout={(event) => {
              positions.current[path] = event.nativeEvent.layout.x;
            }}
            onPress={() => {
              dispatch(setCategory(path));
              reveal(path);
            }}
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

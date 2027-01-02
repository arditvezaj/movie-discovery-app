import { View } from "react-native";
import { Image } from "expo-image";
import { usesSampleFilms } from "../../config";
import { spacing, useTheme } from "../../theme";
import AppText from "../atoms/AppText";

// TMDB asks for its own logo, unchanged, so it comes from their address.
const logo =
  "https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg";

/** TMDB's API terms require this notice and the logo. */
const Attribution = () => {
  const { colors } = useTheme();
  return (
    <View
      style={{
        marginHorizontal: spacing.lg,
        paddingTop: spacing.lg,
        gap: spacing.md,
        borderTopWidth: 1,
        borderTopColor: colors.line,
      }}
    >
      {usesSampleFilms ? (
        <AppText variant="small" color="muted">
          The films here are invented, so the app runs without TMDB.
        </AppText>
      ) : (
        <>
          <Image
            source={logo}
            style={{ width: 110, height: 14 }}
            contentFit="contain"
            contentPosition="left"
            accessibilityLabel="TMDB, The Movie Database"
          />
          <AppText variant="small" color="muted">
            This app uses TMDB and the TMDB APIs but is not endorsed, certified,
            or otherwise approved by TMDB.
          </AppText>
        </>
      )}
    </View>
  );
};

export default Attribution;

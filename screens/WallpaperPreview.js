import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Animated,
  Alert,
} from "react-native";
// import { Image } from 'expo-image';
import React, { useState, useEffect } from "react";
import {
  RectangleGroupIcon,
  XCircleIcon,
} from "react-native-heroicons/outline";
import { ArrowDownTrayIcon } from "react-native-heroicons/outline";
import { useNavigation } from "@react-navigation/native";
import * as FileSystem from 'expo-file-system';

const WallpaperPreview = ({ route }) => {
  const { wallpaper, imgUrl } = route.params;
  const navigation = useNavigation();
  const [hideButtons, setHideButtons] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const scaleValue = React.useRef(new Animated.Value(0)).current;
  const handleDownload = async () => {
    const downloadDest = `${FileSystem.documentDirectory}/Grex/${wallpaper.file.split("/").pop()}`;
  
    try {
      await FileSystem.makeDirectoryAsync(`${FileSystem.documentDirectory}/Grex`, { intermediates: true });
      const downloadResumable = FileSystem.createDownloadResumable(
        `${baseUrl}/${wallpaper.file}`,
        downloadDest
      );
      const { uri } = await downloadResumable.downloadAsync();
      console.log('File downloaded to:', uri);
    } catch (error) {
      console.log('Download error:', error);
    }
  };
  
  
  const setWall = async () => {
    // Show dialog/modal to select wallpaper option
    Alert.alert(
      "Set Wallpaper",
      "Choose an option:",
      [
        {
          text: "Home",
          onPress: () => {
            // Set wallpaper as home
            // setWallpaperAsHome();
          },
        },
        {
          text: "Lockscreen",
          onPress: () => {
            // Set wallpaper as lockscreen
            // setWallpaperAsLockscreen();
          },
        },
        {
          text: "Both",
          onPress: () => {
            // Set wallpaper as both home and lockscreen
            // setWallpaperAsBoth();
          },
        },
      ],
      { cancelable: true }
    );
  };

  const setWallpaperAsHome = async () => {
    try {
      const wallpaperOptions = {
        screen: "home",
        uri: imgUrl, // The URI of the image to set as wallpaper
      };

      await setWallpaper(wallpaperOptions, () =>
        console.log("Wallpaper set as home")
      );
    } catch (error) {
      console.log("Failed to set wallpaper as home:", error);
    }
  };

  const setWallpaperAsLockscreen = async () => {
    try {
      const wallpaperOptions = {
        screen: "lock",
        uri: imgUrl, // The URI of the image to set as wallpaper
      };

      await setWallpaper(wallpaperOptions, () =>
        console.log("Wallpaper set as lockscreen")
      );
    } catch (error) {
      console.log("Failed to set wallpaper as lockscreen:", error);
    }
  };

  const setWallpaperAsBoth = async () => {
    try {
      const wallpaperOptions = {
        screen: "both",
        uri: imgUrl, // The URI of the image to set as wallpaper
      };

      await setWallpaper(
        wallpaperOptions,
        console.log("Wallpaper set as both home and lockscreen")
      );
    } catch (error) {
      console.log("Failed to set wallpaper as both:", error);
    }
  };

  const onDoublePress = () => {
    const time = new Date().getTime();
    const delta = time - lastPress;
    const DOUBLE_PRESS_DELAY = 400;

    if (delta < DOUBLE_PRESS_DELAY) {
      showHeartDebounced();
    }
    setLastPress(time);
  };

  const showHeartDebounced = () => {
    setShowHeart(true);
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(300),
      Animated.timing(scaleValue, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => setShowHeart(false));
  };

  const [lastPress, setLastPress] = useState(0);

  return (
    <SafeAreaView>
      {!hideButtons && (
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="rounded-full bg-[#262626] absolute top-8 left-3 z-10"
        >
          <XCircleIcon size={40} color={"#e8b200"} />
        </TouchableOpacity>
      )}

      {showHeart && (
        <Animated.View
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: [
              { translateX: -20 },
              { translateY: -20 },
              { scale: scaleValue },
            ],
            zIndex: 10,
          }}
        >
          <Image
            source={{
              uri: "https://i.pinimg.com/originals/81/ac/36/81ac364b732acf0df45cf69e8ce8bd82.png",
            }}
            className="w-20 h-20"
          />
        </Animated.View>
      )}
      <TouchableOpacity
        onLongPress={() => setHideButtons(true)}
        onPressOut={() => setHideButtons(false)}
        activeOpacity={1}
        onPress={onDoublePress} // handle double-tap
      >
        <View style={{ zIndex: 0 }}>
          {/* {wallpaper.model !== "live" && wallpaper.model !== "4K" ? (
            <Image
              key={wallpaper._id} // add key prop with a unique value
              source={{
                uri: "${baseUrl}" + wallpaper.file,
              }}
              className="h-full w-full"
            />
          ) : wallpaper.model !== "live" && wallpaper.model !== "4D" ? (
            <Image
              key={wallpaper._id} // add key prop with a unique value
              source={{
                uri: imgUrl,
              }}
              className="h-full w-full"
            />
          ) : (
            wallpaper.file && (
              <React.Fragment key={wallpaper._id}>
                <Video
                  source={{
                    uri: "${baseUrl}/" + wallpaper.file,
                  }} // Can be a URL or a localfile.
                  paused={false}
                  style={{ height: 100, width: 100 }}
                  ref={(ref) => {
                    this.player = ref;
                  }}
                />
              </React.Fragment>
            )
          )} */}

          {wallpaper.type === "4K" ? (
            <Image
              key={wallpaper._id} // add key prop with a unique value
              source={{
                uri: `${baseUrl}/` + wallpaper.file,
              }}
              className="h-full w-full"
            />
          ) : (
            <Image
              key={wallpaper._id} // add key prop with a unique value
              source={{
                uri: imgUrl,
              }}
              className="h-full w-full"
            />
          )}
        </View>

        {!hideButtons && (
          <View
            className="flex-1 flex-row space-x-1 w-full justify-center p-4"
            style={{
              position: "absolute",
              bottom: 20,
              left: 0,
              right: 0,
              zIndex: 10,
              backgroundColor: "#262626",
              borderRadius: 30,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-around",
              paddingHorizontal: 10,
              paddingVertical: 10,
              elevation: 4,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
              marginBottom: 20,
            }}
          >
            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center" }}
              onPress={setWall}
            >
              <RectangleGroupIcon size={30} color={"#e8b200"} />
              <Text style={{ color: "#e8b200", marginLeft: 10 }}>
                Set Wallpaper
              </Text>
            </TouchableOpacity>
            <View
              style={{
                height: "100%",
                width: 1,
                backgroundColor: "#e8b200",
                marginHorizontal: 5,
              }}
            />
            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center" }}
              onPress={handleDownload}
            >
              <ArrowDownTrayIcon size={30} color={"#e8b200"} />
              <Text style={{ color: "#e8b200", marginLeft: 10 }}>Download</Text>
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default WallpaperPreview;

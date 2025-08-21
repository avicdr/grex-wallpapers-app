import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { baseUrl, getKey } from "../config";
import { SafeAreaView } from "react-native";
import * as Progress from "react-native-progress";
import Buttons from "../components/Buttons";
import { useNavigation } from "@react-navigation/native";

const Wallpapers = ({ route }) => {
  const { wallpaperType, categoryName } = route.params;
  const [wallpapers, setWallpapers] = useState([]);
  // const [categoryWallpapers, setCategoryWallpapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1); // Current page for lazy loading
  const [loadingMore, setLoadingMore] = useState(false); // Indicates if more wallpapers are being loaded
  const navigation = useNavigation();

  useEffect(() => {
    setPage(0);
  }, [wallpaperType]);

  useEffect(() => {
    const fetchModelWallpaper = () => {
      const fetchData = async () => {
        try {
          const key = await getKey();
          const response = await axios.post(
            `${baseUrl}/api/search/modelSearch/${wallpaperType}`,
            { page, limit: 50 },
            { headers: { Authorization: `Bearer ${key}` } }
          );
          // console.error(response.data)
          const newWallpapers = response.data.Wallpaper;
          setWallpapers((prevWallpapers) => [
            ...prevWallpapers,
            ...newWallpapers,
          ]);
          setPage(page + 1);
          setLoading(false);
        } catch (error) {
          setLoading(false);
        }
      };

      setLoading(true);
      setWallpapers([]);
      setPage(1);
      fetchData();
    };

    const fetchWallpaperCategory = () => {
      const fetchData = async () => {
        try {
          const key = await getKey();
          const response = await axios.post(
            `${baseUrl}/api/home/`,
            { page, limit: 100 },
            { headers: { Authorization: `Bearer ${key}` } }
          );
          const newWallpapers = response.data.wallpaper;
          newWallpapers.forEach((element) => {
            if (element.name === categoryName) {
              setWallpapers((prevWallpapers) => [
                ...prevWallpapers,
                ...element.wallpapers,
              ]);
            }
          });
          setPage(page + 1);
          setLoading(false);
        } catch (error) {
          setLoading(false);
        }
      };

      setLoading(true);
      setWallpapers([]);
      setPage(1);
      fetchData();
    };
    if (wallpaperType) {
      fetchModelWallpaper();
    } else {
      fetchWallpaperCategory();
    }
  }, [wallpaperType, categoryName]);

  useEffect(() => {
    if (wallpaperType) {
      const loadMore = () => {
        const fetchData = async () => {
          try {
            const key = await getKey();
            const response = await axios.post(
              `${baseUrl}/api/search/modelSearch/${wallpaperType}`,
              { page, limit: 50 },
              { headers: { Authorization: `Bearer ${key}` } }
            );
            const newWallpapers = response.data.Wallpaper;
            setWallpapers((prevWallpapers) => [
              ...prevWallpapers,
              ...newWallpapers,
            ]);
            setLoadingMore(false);
          } catch (error) {
            setLoadingMore(false);
          }
        };

        fetchData();
      };

      loadMore(); // Call the loadMore function
    }
  }, [page, wallpaperType]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={{
        marginHorizontal: 5,
        marginVertical: 3,
        borderWidth: 2,
        borderColor: "#ffc400c0",
        borderRadius: 8,
      }}
      activeOpacity={0.7}
      onPress={() =>
        navigation.navigate("Preview", {
          wallpaper: item,
          imgUrl: `${baseUrl}/` + item.thumbnail,
        })
      }
    >
      <Image
        source={{ uri: `${baseUrl}/` + item.thumbnail }}
        className="h-80 w-[160] rounded"
      />
    </TouchableOpacity>
  );

  const renderLoading = () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Progress.Circle size={50} indeterminate={true} />
    </View>
  );

  const loadMoreWallpapers = () => {
    if (!loadingMore) {
      setLoadingMore(true);
      setPage(page + 1);
    }
  };

  const handleEndReached = () => {
    if (!loading && !loadingMore) {
      loadMoreWallpapers();
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#262626" }}>
      {loading ? (
        renderLoading()
      ) : (
        <React.Fragment>
          <View>
            <Text className="text-xl font-extrabold my-2 text-[#e8b200] text-center block">
              <Text className="text-[#e8b200]">
                {wallpaperType
                  ? wallpaperType.toUpperCase()
                  : categoryName.toUpperCase()}{" "}
                WALLPAPERS
              </Text>
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <View
              className="space-y-1 space-x-3 justify-between items-center"
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
              }}
            >
              <FlatList
                data={wallpapers}
                renderItem={renderItem}
                keyExtractor={(item, index) => index.toString()}
                numColumns={2}
                contentContainerStyle={{
                  paddingHorizontal: 5,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                onEndReached={handleEndReached}
              />
            </View>
          </View>
        </React.Fragment>
      )}
      <Buttons type={wallpaperType} />
    </SafeAreaView>
  );
};

export default Wallpapers;

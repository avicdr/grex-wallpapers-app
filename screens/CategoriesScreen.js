import {
  View,
  Text,
  Image,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { getKey, baseUrl } from "../config";
import * as Progress from "react-native-progress";
import { useNavigation } from "@react-navigation/native";
import Buttons from "../components/Buttons";
import { ArrowRightIcon } from "react-native-heroicons/outline";

const CategoriesScreen = () => {
  const [wallpapers, setWallpapers] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const key = await getKey();
        const response = await axios.post(
          `${baseUrl}/api/home/`,
          { page: 1, limit: 100 },
          { headers: { Authorization: `Bearer ${key}` } }
        );
        // console.log(response)
        setWallpapers(response.data.wallpaper);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  const renderCategory = ({ item }) => (
    <View>
      <View className="flex-row items-center align-center mt-3 justify-between">
        <View className="flex flex-row items-center ml-3">
          <Image
            source={require("../assets/category.png")}
            style={{
              width: 30,
              height: 30,
              tintColor: "#e8b200",
            }}
          />
          <Text className="text-2xl font-extrabold text-[#e8b200] mx-3">
            {item.name.toUpperCase()}
          </Text>
        </View>
        <TouchableOpacity
          className="mr-3"
          activeOpacity={0.7}
          onPress={() => {
            navigation.navigate("Wallpapers", { categoryName: item.name });
          }}
        >
          <ArrowRightIcon size={30} color={"#e8b200"} />
        </TouchableOpacity>
      </View>
      <FlatList
        data={item.wallpapers}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        horizontal={true}
      />
      {/* {wallpapers.map((item, index)=>{
        renderItem(item)
      })} */}
    </View>
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={() =>
        navigation.navigate("Preview", {
          wallpaper: item,
          imgUrl: `${baseUrl}/` + item.thumbnail,
        })
      }
      className="rounded-md p-1"
    >
      <Image
        source={{ uri: `${baseUrl}/` + item.thumbnail }}
        className="h-80 w-[170] rounded"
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

  return (
    <>
      <SafeAreaView style={{ flex: 1 }} className="bg-[#262626]">
        <View className="flex-row items-center justify-center w-full">
          {/* <Text className="text-6xl">Gr</Text> */}
          {/* <Image source={require("../assets/gx_logo.png")} style={{height: 100, width: 240}}/> */}
          {/* <Text className="text-6xl">eX</Text> */}
        </View>
        {wallpapers.length === 0 ? (
          renderLoading()
        ) : (
          <FlatList
            data={wallpapers}
            renderItem={renderCategory}
            keyExtractor={(item, index) => index.toString()}
          />
        )}
        <Buttons />
      </SafeAreaView>
    </>
  );
};

export default CategoriesScreen;

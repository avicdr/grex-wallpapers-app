import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, BackHandler } from "react-native";
import { useNavigation } from "@react-navigation/native";

const Buttons = ({type}) => {
  const navigation = useNavigation();
  const [currentButton, setCurrentButton] = useState(type || ""); // Default current button is "4D"

  const handleButtonPress = (buttonType) => {
    navigation.navigate("Wallpapers", { wallpaperType: buttonType });
    setCurrentButton(buttonType);
  };

  BackHandler.addEventListener("hardwareBackPress", ()=>{
    setCurrentButton("")
  })

  return (
    <View className="absolute bottom-0 w-full m-auto flex-row p-2 justify-center items-center">
      <View className="flex-row p-3">
        <TouchableOpacity
          className={`bg-[#3a3a3a] px-5 space-x-2 py-3 items-center flex-row rounded-tl-lg rounded-bl-lg ${
            currentButton === "4D" ? "bg-[#636363]" : ""
          }`}
          activeOpacity={0.8}
          onPress={() => handleButtonPress("4D")}
        >
          <View className="bg-white rounded-full">
            <Image
              source={{
                uri: "https://alivewesleyan.com/mt-content/uploads/2018/12/thumbnails/4d-logo-web_m_300x299.png",
              }}
              className="w-7 h-7"
            />
          </View>

          <Text className="text-[#e8b200] text-xl">4D</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`bg-[#3a3a3a] px-5 items-center space-x-2 py-4 flex-row ${
            currentButton === "4K" ? "bg-[#919191]" : ""
          }`}
          activeOpacity={0.8}
          onPress={() => handleButtonPress("4K")}
        >
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/2958/2958829.png",
            }}
            className="w-7 h-7 rounded-full"
          />
          <Text className="text-[#e8b200] text-xl">4K</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`bg-[#3a3a3a] px-5 items-center space-x-2 py-4 flex-row rounded-tr-lg rounded-br-lg ${
            currentButton === "live" ? "bg-[#919191]" : ""
          }`}
          activeOpacity={0.8}
          onPress={() => handleButtonPress("live")}
        >
          <Image
            source={{
              uri: "https://static.vecteezy.com/system/resources/thumbnails/016/314/861/small/live-logo-free-png.png",
            }}
            className="w-7 h-7 rounded-full"
          />
          <Text className="text-[#e8b200] text-xl">Live</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Buttons;

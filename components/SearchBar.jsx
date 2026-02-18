import { View, Text,Image, TextInput } from 'react-native'
import React from 'react'
import { icons } from '../constants/icons'


const SearchBar = ({onPress, placeholder,value,onChangeText}) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
      <Image source={icons.search} resizeMethod='contain' tintColor="#ab8bff" />
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#ab8bff"
        className="flex-1 ml-3 text-white"
      />
    </View>
  )
}

export default SearchBar
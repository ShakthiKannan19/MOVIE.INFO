import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { icons } from '../constants/icons'

const MovieCard = ({id,poster_path,title,vote_average,release_date}) => {
  return (
    <Link href={`/movies/${id}`} asChild>
        <TouchableOpacity className="w-[30%]">
            <Image
                source={{uri:poster_path ? 
                    `https://image.tmdb.org/t/p/w500${poster_path}`
                    :`https://placeholder.co/600x400/1a1a1a/fffff.png`
                }}
                className="w-full h-52 rounded-lg"
                resizeMethod='cover'
            />
            <Text numberOfLines={1} className="text-white font-bold text-sm mt-2">{title}</Text>
            <View className="flex-row items-center justify-start gap-x-1">
                <Image source={icons.star} className="size-4" />
                <Text className="text-white text-xs">{Math.round(vote_average)}</Text>
            </View>
            <View className="flex-row items-center justify-between mt-1">
                <Text className="text-light-300 text-xs">{release_date?.split('-')[0]}</Text>
            </View>
        </TouchableOpacity>
    </Link>
  )
}

export default MovieCard
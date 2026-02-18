import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import MovieCard from './MovieCard'
import MaskedView from '@react-native-masked-view/masked-view'
import { images } from '../constants/images'

const TrendingCard = ({movie:{movie_id,title,poster_url},index,maskvalue=false}) => {
  return (
    <View>
      <Link href={`/movies/${movie_id}`} asChild>
        <TouchableOpacity className="w-32 relative pl-5">
            <Image
                source={{uri: poster_url}}
                className="w-32 h-48 rounded-lg"
                resizeMethod='cover'
            />
            {maskvalue && (
              <View className="absolute bottom-5 -left-1 px-2 py-1 rounded-full">
                <MaskedView maskElement={
                    <Text className="text-white font-bold text-6xl">{index+1}</Text>
                }>
                    <Image source={images.rankingGradient} className="size-14" resizeMethod='cover'  />
                </MaskedView>
              </View>
            )}
            <Text className="text-sm font-bold mt-2 text-light-200" numberOfLines={2}>{title}</Text>
        </TouchableOpacity>
      </Link>
    </View>
  )
}

export default TrendingCard
import { View, Text, TouchableOpacity, Image } from 'react-native'
import { Link } from 'expo-router'
import MovieCard from './MovieCard'
import MaskedView from '@react-native-masked-view/masked-view'
import { images } from '../constants/images'

const SaveCard = ({movie:{movie_id,title,poster_path},index}) => {
  return (
    <View>
      <Link href={`/movies/${movie_id}`} asChild>
        <TouchableOpacity className="w-32 relative pl-5">
            <Image
                source={{uri: poster_path}}
                className="w-32 h-48 rounded-lg"
                resizeMethod='cover'
            />
            <Text className="text-sm font-bold mt-2 text-light-200" numberOfLines={2}>{title}</Text>
        </TouchableOpacity>
      </Link>
    </View>
  )
}

export default SaveCard
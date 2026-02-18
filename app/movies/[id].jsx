import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { icons } from '../../constants/icons';
import { fetchMovieDetails } from '../../services/api';
import useFetch from '../../services/useFetch';
import { getSavedMovies, saveMovies } from '../../services/appwrite';

const MovieInfo = ({label,value})=>(
  <View className="flex-col items-start justify-center mt-5">
    <Text className="text-light-200 font-normal text-sm">{label}</Text>
    <Text className="text-light-100 font-bold text-lg mt-1">{value || 'N/A'}</Text>
  </View>
)

export default function MovieDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { data: movie, loading } = useFetch(() => fetchMovieDetails(id));
  const {data:savedMovies,loading:savedMoviesLoading} = useFetch(()=>getSavedMovies());


  const handleSaveMovie = async (movie) => {
    try{
      await saveMovies(movie);
    }
    catch(error){
      console.error("Error saving movie:", error);
    }
  }

  const isMovieSaved = savedMovies?.some(savedMovie => savedMovie.movie_id === movie?.id);

  if (loading || !movie) {
    return (
      <View className="flex-1 bg-primary items-center justify-center">
        <Text className="text-white">Loading...</Text>
      </View>
    );
  }

  return (
    <View className="bg-primary flex-1">
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`}}
          className="w-full h-[550px] rounded-lg" 
          resizeMethod='stretch'
        />

        <View className="flex-col items-start mt-5 px-5">
          <Text className="text-white text-2xl font-bold">
            {movie.title}
          </Text>

          <View className="flex-row items-center gap-x-1 mt-2">
            <Text className="text-sm text-light-200">
              {movie?.release_date?.split('-')[0]}
            </Text>
            <Text className="text-light-200 text-sm">{movie?.runtime}m</Text>
          </View>

          <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-2 mt-2">
            <Image source={icons.star} className="size-4" />
            <Text className="text-white font-bold text-sm">
              {Math.round(movie?.vote_average ??0)}/10
            </Text>
            <Text className="text-light-200 text-sm">
              ({movie?.vote_count ?? 0} votes)
            </Text>
          </View>

          {isMovieSaved?
            <TouchableOpacity>
              <View className="flex-row items-center bg-dark-100 px-2 py-2 rounded-md gap-x-2 mt-2">
                <Image source={icons.saved} className="size-5" />
              </View>
            </TouchableOpacity>
          :
            <TouchableOpacity onPress={()=>handleSaveMovie(movie)}>
              <View className="flex-row items-center bg-dark-100 px-2 py-2 rounded-md gap-x-2 mt-2">
                <Image source={icons.save} className="size-5" tintColor="#ffffff" />
              </View>
            </TouchableOpacity>   
          }

          <MovieInfo label="Overview" value={movie?.overview} />

          <MovieInfo label="Genres" value={movie?.genres?.map(g => g.name).join(' - ') || 'N/A'} />

          <View className="flex flex-row justify-between w-1/2 gap-x-5">
            <MovieInfo label="Budget" value={`$${movie?.budget /1_00_000} million`} />
            <MovieInfo label="Revenue" value={`$${Math.round(movie?.revenue /1_00_000) || 0} million`} />
          </View>

          <MovieInfo label="Production Companies" value={movie?.production_companies?.map(c=>c.name).join(' - ') || 'N/A'} />

        </View>
        
      </ScrollView>

      <TouchableOpacity className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg flex-row py-3.5 items-center justify-center z-50" onPress={router.back}>
        <Image source={icons.arrow} className="size-5 mr-1 mt-0.5 rotate-180" tintColor="#ffffff" />
        <Text className="text-white font-semibold text-base">Go back</Text>
      </TouchableOpacity>
      
    </View>
  );
}

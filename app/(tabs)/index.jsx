import { ActivityIndicator, FlatList, Image, Text, View } from "react-native";
import { images } from "../../constants/images";
import { icons } from "../../constants/icons";
import SearchBar from "../../components/SearchBar";
import { useRouter } from "expo-router";
import useFetch from "../../services/useFetch";
import { fetchMovies } from "../../services/api";
import MovieCard from "../../components/MovieCard";
import { getTrendingMovies } from "../../services/appwrite";
import TrendingCard from "../../components/TrendingCard";

export default function Index() {

  const router = useRouter();

  const { data, loading, error } = useFetch(() => fetchMovies({ query: "" }));

  const {data: trendingMovies, loading: trendingLoading, error: trendingError} =useFetch(getTrendingMovies)

  return (
    <View className="flex-1 bg-primary">
      
      <Image source={images.bg} className="absolute w-full z-0" />

      {loading || trendingLoading ? (
        <ActivityIndicator size="large" color="#ab8bff" className="mt-10" />
      ) : error || trendingError ? (
        <Text className="text-white text-center mt-10">Error loading movies</Text>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          numColumns={3}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 10 }}
          
          ListHeaderComponent={
            <>
              <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

              <SearchBar
                onPress={() => router.push("/Search")}
                placeholder="Search Movies..."
              />
              {trendingMovies &&
                <View className="mt-10">
                  <Text className="text-white text-xl font-bold mb-5">Trending Movies</Text>
                  <FlatList 
                    data={trendingMovies}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    ItemSeparatorComponent={()=><View className="w-5" />}
                    renderItem={({item,index})=>(
                      <TrendingCard movie={item} index={index} maskvalue={true} />
                    )}
                    keyExtractor={(item)=>item.movie_id}
                  />
                </View>
              }

              <View className="mt-5 mb-5">
                <Text className="text-white text-xl font-bold mt-5 mb-3">
                  Latest Movies
                </Text>
                
              </View>
            </>
          }

          renderItem={({ item }) => <MovieCard {...item} />}

          columnWrapperStyle={{
            justifyContent: "flex-start",
            gap: 20,
            paddingRight: 5,
            paddingBottom: 10,
          }}
        />
      )}
    </View>
  );
}

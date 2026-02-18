import { View, Text, Image, FlatList, ActivityIndicator } from 'react-native'
import { images } from '../../constants/images'
import MovieCard from '../../components/MovieCard'
import { useRouter } from 'expo-router';
import useFetch from '../../services/useFetch';
import { fetchMovies } from '../../services/api';
import { icons } from '../../constants/icons';
import SearchBar from '../../components/SearchBar';
import { useEffect, useState } from 'react';
import { updateSearchCount } from '../../services/appwrite';

const Search = () => {

  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");

  const {data,loading,error,fetchData,reset} = useFetch(()=>fetchMovies({query:searchQuery}),false);

  useEffect(()=>{
    const timeoutId = setTimeout(async ()=>{
      if(searchQuery.trim()){
        await fetchData();
      }
      else{
        reset();
      }
    },500)
    
    return ()=>{
      clearTimeout(timeoutId);
    } 
  },[searchQuery])

  useEffect(()=>{
    if(data?.length>0){
      updateSearchCount(searchQuery,data[0]);
    }
  },[data])


  return (
    <View className="flex-1 bg-primary">

      <Image source={images.bg} className="absolute w-full z-0" resizeMethod='cover' />
      
      <FlatList
          data={data}
          renderItem={({item})=><MovieCard {...item} />}
          keyExtractor={(item)=>item.id.toString()}
          className="px-5"
          numColumns={3}
          columnWrapperStyle={{
            justifyContent: "center",
            gap: 20,
            marginVertical:16,
          }}
          contentContainerStyle={{
            paddingBottom: 100,
          }}
          ListHeaderComponent={
            <>
              <View className="w-full flex-row justify-center mt-20 items-center">
                <Image source={icons.logo} className="w-12 h-10 " />
              </View>
              
              <View className="my-4">
                <SearchBar 
                  value={searchQuery}
                  placeholder="Search Movies..." 
                  onChangeText={(text)=>setSearchQuery(text)}
                />
              </View>

              {loading &&
                  <ActivityIndicator size="large" color="#ab8bff" className="my-3" /> 
              }

              {error &&
                <Text className="text-red px-5 my-3">
                  Error : {error.message}
                </Text>
              }

              {!loading && !error && searchQuery.trim() && data?.length>0 &&
                <Text className="text-xl text-white font-bold">
                  Search results for {' '}
                  <Text className="text-accent">{searchQuery}</Text>
                </Text>
              }
            </>
          }
          ListEmptyComponent={
            !loading && !error ?(
              <View className="mt-10 px-5">
                <Text className="text-center text-gray-500">
                  {searchQuery.trim()?'No movies found': 'Search for a movie'}
                </Text>
              </View>
            ):null
          }
        />
    </View>
  )
}

export default Search
import { View, Text, Image, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { icons } from '../../constants/icons'
import useFetch from '../../services/useFetch';
import { getSavedMovies } from '../../services/appwrite';
import TrendingCard from '../../components/TrendingCard';
import SaveCard from '../../components/SaveCard';

const Saved = () => {

  const[savedMovies, setSavedMovies] = useState([]);

  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);


  useEffect(()=>{
    const fetchSavedMovies = async () => {

      try{
        const result = await getSavedMovies();
        setSavedMovies(result)
      }
      catch(err){
        console.error("Error fetching saved movies:", err);
        setError(err);
      }
      finally{
        setLoading(false);
      }
    }
    fetchSavedMovies();
  },[])

 return (
    <View className="flex-1 bg-primary">

      

      {loading &&
        <View>
          <ActivityIndicator size="large" color="#ab8bff" className="mt-10" />
        </View>
      }

      {error &&
        <View>
          <Text className="text-white text-center mt-10">Error loading saved movies: {error.message} </Text>
        </View>
      }

      {!loading && !error &&
        <FlatList
          data={savedMovies}
          keyExtractor={(item) => item.$id}
          numColumns={3}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 10 }}
          renderItem={({ item, index }) => (
            <View>
              <SaveCard movie={item} index={index} />
            </View>
          )}
          columnWrapperStyle={{
            justifyContent: "flex-start",
            gap: 20,
            paddingRight: 5,
            paddingBottom: 10,
          }}
          ListHeaderComponent={
            <View className="flex-row items-center justify-between mt-10 mb-5">
              <Text className="text-white text-2xl font-bold mt-10">Saved Movies</Text>
            </View>
          }
        />
      }

    </View>
  )
}

export default Saved
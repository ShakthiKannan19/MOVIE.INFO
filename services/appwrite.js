import { Client, Databases, ID, Query } from "appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID_LATEST_MOVIES;
const COLLECTION_ID_SAVED_MOVIES = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID_SAVE;

const client = new Client()
    .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT)
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID)
    .setDevKey(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_DEV_KEY);

const database = new Databases(client);

export const updateSearchCount = async (query,movie) =>{
    //check if a record of the search has already exists in the database
    try{
        const result = await database.listDocuments(DATABASE_ID,COLLECTION_ID,[
            Query.equal("searchTerm",query)
        ])
        console.log(result);

        if(result.documents.length > 0){
            const existingMovie = result.documents[0];

            await database.updateDocument(DATABASE_ID,COLLECTION_ID,existingMovie.$id,{
                count: existingMovie.count + 1,
            })
        }
        else{
            await database.createDocument(DATABASE_ID,COLLECTION_ID,ID.unique(),{
                searchTerm: query,
                movie_id:movie?.id,
                count: 1,
                title: movie?.title,
                poster_url:`https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
            })
        }
    }
    catch(error){
        console.error("Error updating search count:", error);
        throw error;
    }
}

export const getTrendingMovies = async () =>{
    try{
        const result = await database.listDocuments(DATABASE_ID,COLLECTION_ID,[
            Query.limit(5),
            Query.orderDesc("count"),
        ])
        return result.documents;
    }
    catch(error){
        console.error("Error fetching trending movies:", error);
        throw error;
    }
}

export const saveMovies = async (movie) =>{
    //check if a record of the search has already exists in the database
    try{
        const result = await database.listDocuments(DATABASE_ID,COLLECTION_ID_SAVED_MOVIES)
        console.log(result.documents);

        // await database.createDocument(DATABASE_ID,COLLECTION_ID_SAVED_MOVIES,ID.unique(),{
        //         movie_id:movie?.id,
        //         poster_path:`https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
        //         title: movie?.title,
        //         vote_average: movie?.vote_average,
        //         release_date: movie?.release_date,
        //     })
        if(result.documents.some(doc=>doc.movie_id === movie.id)){
            alert("Movie already saved");
            return;
        }
        else{
            await database.createDocument(DATABASE_ID,COLLECTION_ID_SAVED_MOVIES,ID.unique(),{
                movie_id:movie?.id,
                poster_path:`https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
                title: movie?.title,
                vote_average: movie?.vote_average,
                release_date: movie?.release_date,
            })
            alert("Movie saved successfully");
        }
        
        
    }
    catch(error){
        console.error("Error saving movie:", error);
        throw error;
    }
}

export const getSavedMovies = async () =>{
    try{
        const result = await database.listDocuments(DATABASE_ID,COLLECTION_ID_SAVED_MOVIES)
        console.log("for app",result);
        return result.documents;
    }
    catch(error){
        console.error("Error fetching saved movies:", error);
        throw error;
    }
}
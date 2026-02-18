import { useEffect, useState } from "react";

const useFetch = (fetchFunction,autoFetch = true) =>{
    const [data,setData] = useState(null);
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState(null);

    const fetchData = async()=>{
        setLoading(true);
        try{
            setError(null);
            const result = await fetchFunction();
            setData(result);
        }
        catch(err){
            setError(err instanceof Error ? err : new Error("An error occurred"));
        }
        finally{
            setLoading(false);
        }
    }

    
    const reset = () => {
        setData(null);
        setError(null);
        setLoading(false);
    }

    useEffect(()=>{
        if(autoFetch){
            fetchData();
        }
    },[autoFetch])

    return {data,loading,error,fetchData,reset};
}

export default useFetch;
import { useCallback, useEffect, useState } from "react";


function useFetch(url, options={}, immediate=true) {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(immediate);

    const fetchData = useCallback(async (customOptions={}) => {
        if(!url) return;

        setLoading(true);
        setError(null);

        try {
            const res = await fetch(url, {
                headers:{
                    "Content-Type": "application/json",
                    ...options.headers,
                    ...customOptions.headers,
                },
                ...options,
                ...customOptions,
            });

            if(!res.ok) throw new Error("Failed to Fetch!...");
            
            const result = await res.json();
            setData(result);

            return result
            
        } catch (error) {
            setError(error.message);

        } finally{
            setLoading(false);
        };

    },[url]);

    useEffect(()=>{
        if(immediate){fetchData();}

    },[fetchData, immediate]);

    const post = (body) =>{
        fetchData({
            method: 'POST',
            body: JSON.stringify(body)
        });
    };

    const patch = (body)=>{
        fetchData({
            method: 'PATCH',
            body: JSON.stringify(body)
        })
    };

    const remove = (body)=> fetchData({
        method: 'DELETE'
    });

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    post,
    patch,
    remove,

  }
};

export default useFetch;
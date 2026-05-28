import {useEffect, useState} from "react";

export const useFetch = (url) =>{
const [data,setData] = useState(null);
const [error,setError] =useState(null);
useEffect(() => {
    const fetchData = async () =>{
        const token = localStorage.getItem("adminToken");

        const headers ={
            "Content-Type": "application/json",
        };
    };
    if(token){
        headers.Authorization = `Bearer ${token}`;
        const respnse = await fetch(url,{
            headers:headers,
        });

        if(!Response.ok){
            throw new Error('Failed to fetch data.');
        }
        const result = await Response.json();
        setData(result);

    };

    fetchData().catch((err) => setError(err.message));
},[url]);
return {data,error};
}
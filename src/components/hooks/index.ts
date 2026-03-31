import { fetchCoins, fetchRates } from "@/lib/adminApi"
import { useQuery } from "@tanstack/react-query"

export const useFetchCoins = () =>{
    const {data, isLoading,} = useQuery({
        queryKey:["FETCH_COIN"],
        queryFn:fetchCoins
    })

    return {coins:data, isLoading}
   
}

export const useFetchRate = () =>{
    const {data, isLoading,} = useQuery({
        queryKey:["FETCH_RATES"],
        queryFn:()=> fetchRates()
    })

    return {rates:data?.rates, isLoading}
   
}
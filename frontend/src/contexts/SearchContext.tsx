import React, { useContext, useState } from "react";

type SearchContext = {
    destination: string;
    checkIn: Date;
    checkOut: Date;
    adultMax: number;
    childMax: number;
    hotelId: string;
    saveSearchContext: (
        destination: string,
        checkIn: Date,
        checkOut: Date,
        adultMax: number,
        childMax: number,
    ) => void;
}
const SearchContext = React.createContext<SearchContext | undefined>(undefined);

type SearchContextProviderProps = {
    children: React.ReactNode;
}

export const SearchContextProvider = ({ children }: SearchContextProviderProps) => {
    const [destination, setDestination] = useState<string>(() =>
        sessionStorage.getItem("destination") || "");
    const [checkIn, setCheckIn] = useState<Date>(() =>
        new Date(sessionStorage.getItem("checkIn") || new Date().toISOString()));
    const [checkOut, setCheckOut] = useState<Date>(() =>
        new Date(sessionStorage.getItem("checkOut") || new Date().toISOString()));
    const [adultMax, setAdultCount] = useState<number>(() =>
        parseInt(sessionStorage.getItem("adultMax") || "1"));
    const [childMax, setChildCount] = useState<number>(() =>
        parseInt(sessionStorage.getItem("childMax") || "1"));
    const [hotelId, setHotelId] = useState<string>(() =>
        sessionStorage.getItem("hotelId") || "");

    const saveSearchContext = (
        destination: string,
        checkIn: Date,
        checkOut: Date,
        adultMax: number,
        childMax: number,
        hotelId?: string
    ) => {
        setDestination(destination);
        setCheckIn(checkIn);
        setCheckOut(checkOut);
        setAdultCount(adultMax);
        setChildCount(childMax);
        if (hotelId) {
            setHotelId(hotelId)
        }
        sessionStorage.setItem("destination", destination);
        sessionStorage.setItem("checkIn", checkIn.toISOString());
        sessionStorage.setItem("checkOut", checkOut.toISOString());
        sessionStorage.setItem("adultMax", adultMax.toString());
        sessionStorage.setItem("childMax", childMax.toString());
        if (hotelId) {
            sessionStorage.setItem("hotelId", hotelId)
        }
    }
    return (
        <SearchContext.Provider value={{
            destination, checkIn, checkOut, adultMax, childMax, hotelId, saveSearchContext
        }}>
            {children}
        </SearchContext.Provider>
    )
}
export const useSearchContext = () => {
    const context = useContext(SearchContext);
    return context as SearchContext;
}
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import React from "react";

interface Props {
    children: React.ReactNode;
}
export default function LayOut({ children }: Props) {
    return (
        <div className="flex flex-col min-h-screen min-w-[100vw] w-fit">
            <Header />
            <Hero />
            <div className="container mx-auto py-10 flex-1">
                {children}
            </div>
            <Footer />
        </div>
    )
}
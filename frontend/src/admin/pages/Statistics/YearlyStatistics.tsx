import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useQuery } from 'react-query';
import * as bookingApiClient from "@/api/booking-api-client";

// Register necessary components
ChartJS.register(ArcElement, Tooltip, Legend);

export default function YearlyStatistics() {
    const { data: bookingData, isLoading } = useQuery(
        "monthEarn",
        bookingApiClient.monthEarn
    );

    if (isLoading) return <div>Loading...</div>;

    const currentYear = new Date().getFullYear();

    // Initialize an array for yearly sales (adjust size based on your data)
    const yearlySales = Array(3).fill(0); // Assuming you want data for the last 3 years

    // Populate the yearlySales array based on bookingData
    bookingData?.forEach((booking: any) => {
        const yearIndex = booking._id.year - (currentYear-1); // Adjust based on your starting year (2021)
        if (yearIndex >= 0 && yearIndex < yearlySales.length) {
            yearlySales[yearIndex] += booking.totalSales; // Sum up sales for the year
        }
    });

    // Data for the pie chart
    const data = {
        labels: [currentYear - 1, currentYear, currentYear + 1], // Adjust labels if necessary
        datasets: [{
            label: 'Thống kê theo năm',
            data: yearlySales, // Use computed yearly sales
            backgroundColor: [
                'rgba(255, 99, 132, 0.5)',
                'rgba(54, 162, 235, 0.5)',
                'rgba(255, 206, 86, 0.5)'
            ],
            borderColor: [
                'rgba(255, 99, 132, 2)',
                'rgba(54, 162, 235, 2)',
                'rgba(255, 206, 86, 2)'
            ],
            borderWidth: 1,
        }],
    };

    return (
        <div className='flex flex-col h-full w-full bg-gray-100 p-10'>
            <Pie data={data} className='mx-auto items-center w-[600px] h-[600px]' />
        </div>
    );
}

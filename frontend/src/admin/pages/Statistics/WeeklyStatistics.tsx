import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { useQuery } from 'react-query';
import * as bookingApiClient from "@/api/booking-api-client";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);
export default function WeeklyStatistics() {
    const { data: bookingData } = useQuery(
        "weekEarn",
        bookingApiClient.weekEarn
    );

    const weeklySales = Array(7).fill(0);
    bookingData?.forEach((booking: any) => {
        const weekIndex = booking.day - 1; // Adjust for 0-based index
        weeklySales[weekIndex] += booking.totalSales; // Sum up sales for the month
    });

    const data = {
        labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        datasets: [{
            label: 'Weekly Statistics',
            data: weeklySales,
            backgroundColor: 'rgba(255, 99, 132, 0.7)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1,
        }],
    };

    const options = {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    };

    return (
        <div className="flex flex-col h-full w-full bg-gray-100 p-10">
            <Bar data={data} options={options} className="mx-auto items-center" width={1000} height={500}/>
        </div>
    );
}
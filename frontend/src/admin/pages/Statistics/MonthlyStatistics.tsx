import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, LinearScale, CategoryScale, Title, Tooltip, Legend } from 'chart.js';
import { useQuery } from 'react-query';
import * as bookingApiClient from "@/api/booking-api-client";

// Đăng ký các thành phần cần thiết
ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Title, Tooltip, Legend);

export default function MonthlyStatistics() {
    const { data: bookingData } = useQuery(
        "monthEarn",
        bookingApiClient.monthEarn
    );

    // Dữ liệu thống kê theo tháng
    console.log(bookingData);
    // Initialize an array with 12 months and set sales to 0
    const monthlySales = Array(12).fill(0);

    // Populate the monthlySales array based on bookingData
    bookingData?.forEach((booking: any) => {
        const monthIndex = booking._id.month - 1; // Adjust for 0-based index
        monthlySales[monthIndex] += booking.totalSales; // Sum up sales for the month
    });
    
    const data = {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], // Các tháng
        datasets: [{
            label: 'Monthly Statistics',
            data: monthlySales, // Dữ liệu cho từng tháng
            fill: false,
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1,
        }],
    };

    return (
        <div className='flex flex-col h-full w-full bg-gray-100 p-10'>
            <Line data={data} className="mx-auto items-center" width={1100} height={550} />
        </div>
    );
}
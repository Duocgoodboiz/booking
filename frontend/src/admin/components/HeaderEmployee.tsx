import { Layout } from "antd";
import { Link } from "react-router-dom";


export default function HeaderEmployee() {

    const { Header } = Layout;
    return (
        <>
            <Header className='flex items-center justify-between'>
                <div className="demo-logo text-white font-bold text-xl italic pr-10"><Link to='/employee'>Booking App</Link></div>
            </Header>
        </>
    )
}
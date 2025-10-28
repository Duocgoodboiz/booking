import { Layout, Menu } from "antd";
import { CheckOutlined, DashboardOutlined, HomeOutlined, LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { MdRoomService } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "react-query";
import * as userApiClient from "../../api/user-api-client";
import { useAppContext } from "@/contexts/AppContext";

export default function SiderEmployee() {
    const { Sider } = Layout;
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { showToast } = useAppContext();

    const mutation = useMutation(userApiClient.signOut, {
        onSuccess: async () => {
            await queryClient.invalidateQueries("validateToken");
            setTimeout(() => {
                navigate('/sign-in')
            }, 500);
            showToast({ message: "Signed Out!", type: "SUCCESS" })
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" })
        }
    })
    const handleLogout = () => {
        mutation.mutate();
    }

    return (
        <>
            <Sider className="w-[200px] h-auto min-h-screen">
                <Menu
                    theme="dark"
                    mode="inline"
                    defaultSelectedKeys={['1']}
                    defaultOpenKeys={['sub1']}
                    // className="h-full left-0"

                    items={[
                        {
                            key: 'dashboard1',
                            icon: <DashboardOutlined />,
                            label: <Link to='/employee'>Dashboard</Link>,
                        },
                        {
                            key: 'hotel1',
                            icon: <HomeOutlined />,
                            label: <Link to='/employee-list-hotels'>Hotels</Link>
                        },
                        {
                            key: 'users1',
                            icon: <UserOutlined />,
                            label: <Link to='/employee-list-users'>Customers</Link>
                        },
                        {
                            key: 'booking1',
                            icon: <MdRoomService />,
                            label: <Link to='/employee-list-bookings'>Bookings</Link>,
                        },
                        {
                            key: 'checkin1',
                            icon: <CheckOutlined />,
                            label: <Link to='/employee-checkin'>Checkin</Link>,
                        },
                        {
                            key: "logout1",
                            icon: <LogoutOutlined />,
                            label: "Log-out",
                            onClick: handleLogout,
                        }
                    ]}
                />
            </Sider>
        </>
    )
}
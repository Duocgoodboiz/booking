import { Layout, Menu } from "antd";
import { DashboardOutlined, HomeOutlined, LogoutOutlined, MoneyCollectOutlined, UserOutlined } from '@ant-design/icons';
import { MdRoomService } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "react-query";
import * as userApiClient from "../../api/user-api-client";
import { useAppContext } from "@/contexts/AppContext";

export default function SiderAdmin() {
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
                            key: 'dashboard',
                            icon: <DashboardOutlined />,
                            label: <Link to='/admin'>Dashboard</Link>, //later examples edit to label: <Link to='...path...:v'>Hotels</Link>,
                        },
                        {
                            key: 'hotel',
                            icon: <HomeOutlined />,
                            label: <Link to='/list-hotels'>Hotels</Link>
                        },
                        {
                            key: 'users',
                            icon: <UserOutlined />,
                            label: <Link to='/list-users'>Users</Link>
                        },
                        {
                            key: 'booking',
                            icon: <MdRoomService />,
                            label: <Link to='/list-bookings'>Booking</Link>,
                        },
                        {
                            key: 'comment',
                            icon: <MdRoomService />,
                            label: <Link to='/list-comments'>Comment</Link>,
                        },
                        {
                            key: 'money',
                            icon: <MoneyCollectOutlined />,
                            label: 'Money',

                            children: [
                                {
                                    key: 'money1',
                                    label: <Link to='/weekly-statistics'>Weekly Statistics</Link>
                                },
                                {
                                    key: 'money2',
                                    label: <Link to='/monthly-statistics'>Monthly Statistics</Link>
                                },
                                {
                                    key: 'money3',
                                    label: <Link to='/yearly-statistics'>Yearly Statistics</Link>
                                }
                            ]
                        },
                        {
                            key: "logout",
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
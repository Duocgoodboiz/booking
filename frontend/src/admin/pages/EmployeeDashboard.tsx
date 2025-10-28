import React from 'react';
import { Link } from 'react-router-dom';
import { Layout, Typography, Row, Col, Card, Button } from 'antd';
import { motion } from 'framer-motion';

const { Header, Content } = Layout;
const { Title } = Typography;

const EmployeeDashboard: React.FC = () => {
    const menuItems = [
        { link: '/employee-list-hotels', label: 'View Hotels' },
        { link: '/employee-list-users', label: 'View Customers' },
        { link: '/employee-list-bookings', label: 'Manage Bookings' },
    ];

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{ backgroundColor: '#00203fff', textAlign: 'center' }}>
                <Title level={2} style={{ display: "flex", justifyContent: "center",color: '#adefd1ff', margin: 10, alignItems: "center" }}>
                    Employee Dashboard
                </Title>
            </Header>
            <Content style={{ padding: '20px', backgroundColor: '#f0f2f5' }}>
                <Row gutter={16}>
                    <Col span={24}>
                        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                            <Title level={4} style={{ color: '#555', fontSize: "25px" }}>
                                Welcome! Use the buttons below to manage your dashboard efficiently.
                            </Title>
                        </div>
                    </Col>
                </Row>
                <Row gutter={16} justify="center">
                    {menuItems.map((item, index) => (
                        <Col span={6} key={index}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                                <Card style={{ borderRadius: '10px', minHeight: "100px" }} hoverable>
                                    <Link to={item.link}>
                                        <Button
                                            style={{
                                                width: '100%',
                                                backgroundColor: '#00203fff',
                                                color: '#adefd1ff',
                                                borderRadius: '10px',
                                                fontWeight: 'bold',
                                                height: "100px",
                                                fontSize: "20px"
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = '#adefd1ff';
                                                e.currentTarget.style.color = '#00203fff';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '#00203fff';
                                                e.currentTarget.style.color = '#adefd1ff';
                                            }}
                                        >
                                            {item.label}
                                        </Button>
                                    </Link>
                                </Card>
                            </motion.div>
                        </Col>
                    ))}
                </Row>
            </Content>
        </Layout>
    );
};

export default EmployeeDashboard;
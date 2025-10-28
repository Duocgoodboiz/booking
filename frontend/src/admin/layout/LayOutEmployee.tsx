import { Layout, theme } from "antd";
import HeaderEmployee from "../components/HeaderEmployee";
import SiderEmployee from "../components/SiderEmployee";

export type Props = {
    children: React.ReactNode;
}
export default function LayOutEmployee({ children }: Props) {
    const { Content } = Layout;

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();
    return (
        <Layout>
            <HeaderEmployee/>
            <Layout>
                <SiderEmployee/>
                <Layout>
                    <Content
                        style={{
                            padding: 24,
                            margin: 0,
                            minHeight: 280,
                            background: colorBgContainer,
                            borderRadius: borderRadiusLG,
                        }}
                    >
                        {children}
                    </Content>
                </Layout>
            </Layout>
        </Layout>
    )
}
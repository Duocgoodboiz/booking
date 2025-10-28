import { Navigate, Outlet } from "react-router-dom";

export type Props = {
    allowedRoles: Array<"admin" | "users" | "employee">;
}
export default function ProtectRoute({ allowedRoles }: Props) {
    const role = localStorage.getItem('role') as 'admin' | 'users' | 'employee';

    return (
        <>
            {allowedRoles.includes(role) ? <Outlet /> : <Navigate to="/unauthorized" />}
        </>
    )
}
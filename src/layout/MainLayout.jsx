import Header from "../components/Header.jsx";
import {Outlet} from "react-router";

export default function MainLayout(){
    return (
    <>
        <Header />,
        <Outlet />
    </>
);
}
import { Outlet } from "react-router-dom";
import Nav from "./Nav";

function Layout() {
    return (
        <>
            <header><h1>My Application</h1></header>
            <Nav />
            <main>
                <Outlet />
            </main>
            <footer><p>&copy; 2024 My Application</p></footer>
        </>
    );
}
export default Layout;
import { Link } from "react-router-dom";
function Nav() {
    const ulstyle = {
        listStyleType: "none",
        display: "flex",
        gap: "1rem",
        padding: 0,
    };
    return (
        <nav>
            <ul style={ulstyle}>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/products">Products</Link>
                </li>
                <li>
                    <Link to="/contact">Contact</Link>
                </li>
                <li>
                    <Link to="/profile">Profile</Link>
                </li>
            </ul>
        </nav>
    );
}
export default Nav;
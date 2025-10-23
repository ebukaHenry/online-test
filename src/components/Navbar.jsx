import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="fixed w-full top-0 left-0 bg-black shadow-md">
            <div className="flex justify-between items-center py-4 px-6">
                <h1 className="text-2xl text-white font-bold">
                    <Link to="/exam-page">Henry's Test</Link>
                </h1>
                <div className="space-x-4 hidden md:flex">
                    <Link to="/login" className="text-white hover:underline">
                        Login
                    </Link>
                </div>
            </div>
        </nav>
    );
    
}

export default Navbar;
import { useNavigate } from "react-router";

const TopBar = () => {
    const navigate = useNavigate();
    return (
        <nav className="bg-white shadow-lg w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-2xl font-bold text-blue-600">MyLogo</span>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex md:items-center md:space-x-8">
                        <a onClick={() => navigate("/")} className="cursor-pointer text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                            Home
                        </a>
                        <a onClick={() => navigate("/product")} className="cursor-pointer text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                            Product
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default TopBar;
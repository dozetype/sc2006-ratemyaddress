import { Outlet } from "react-router-dom";
import HomeButton from "./buttons/HomeButton";
import ProfileButton from "./buttons/ProfileButton";
import LikePageButton from "./buttons/LikePageButton";
import AuthChecker from "./LoginPage/AuthChecker";  

const AppLayout = () => {
    return (
        <div className="min-h-screen bg-amber-50 text-stone-900">
            <AuthChecker />
            <header className="flex items-center justify-between px-4 py-2 bg-white/90 backdrop-blur border-b border-stone-200 shadow-sm">
                <HomeButton />
                <div className="flex items-center space-x-4">
                    <LikePageButton /> {/* warm heart pairs well with sand */}
                    <ProfileButton />
                </div>
            </header>
            <Outlet />
        </div>
    );
};

export default AppLayout;

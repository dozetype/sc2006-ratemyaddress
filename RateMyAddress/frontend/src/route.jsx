import { createBrowserRouter } from "react-router-dom";

import HomePageScreen from "./screens/HomePageScreen";
import AppLayout from "./components/AppLayout";
import LoginPageScreen from "./screens/LoginPageScreen";
import RequireAuth from "./components/LoginPage/RequireAuth";
import ProfilePageScreen from "./screens/ProfilePageScreen";
import LikedPageScreen from "./screens/LikedPageScreen";

const router = createBrowserRouter([
    {
        path: "/login",
        element: <LoginPageScreen />,
    },
    {
        element: <AppLayout />,
        children: [
            { path: "/", element: (<RequireAuth><HomePageScreen /></RequireAuth>) },
            { path: "/profile", element: <ProfilePageScreen /> },
            { path: "/likes", element: <LikedPageScreen /> },
        ],
    },
]);

export default router;

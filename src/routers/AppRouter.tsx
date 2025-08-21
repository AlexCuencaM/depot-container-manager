import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import PublicRoute from "./components/PublicRoute";
import { LoginView } from "../pages/Login/LoginView";
import PrivateRoute from "./components/PrivateRoute";
import { ResponsiveDrawer } from "../ui/Navbar/Navbar";
import { HomeView } from "../pages/Home/HomeView";

export const AppRouter = createBrowserRouter(createRoutesFromElements(
    <>
        <Route    
            path="/login"
            element={
                <PublicRoute>
                    <LoginView/>   
                </PublicRoute>
            }
        />
        <Route
            path="/"
            element={
                <PublicRoute>
                    <LoginView/>   
                </PublicRoute>
            }
        /> 
        <Route path="/app" element={
            <PrivateRoute>
                <ResponsiveDrawer/>
            </PrivateRoute>
        }>
            <Route
                path="home" element={
                    <HomeView/>
                }
            />
        </Route>
    </>
));
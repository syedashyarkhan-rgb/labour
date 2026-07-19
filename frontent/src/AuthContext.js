import { createContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    // Page refresh hone par token localStorage se aa jayega
    const [token, setToken] = useState(localStorage.getItem("token"));

    const login = (userToken) => {
        // Browser me token save karo
        localStorage.setItem("token", userToken);

        // State update karo
        setToken(userToken);
    };

    const logout = () => {
        // Browser se token delete karo
        localStorage.removeItem("token");

        // State bhi clear karo
        setToken(null);
    };

    const isAuthenticated = !!token;

    console.log("Token:", token);
    console.log("Is Authenticated:", isAuthenticated);

    return (
        <AuthContext.Provider
            value={{
                token,
                isAuthenticated,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;




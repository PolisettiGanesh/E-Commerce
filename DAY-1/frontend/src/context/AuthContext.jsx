import {
    createContext,
    useContext,
    useEffect,
    useState,
  } from "react";

  /* Create Context */
  const AuthContext = createContext();

  /* Provider */
  export const AuthProvider = ({ children }) => {

    /* User State */
    const [user, setUser] = useState(null);

    /* Loading */
    const [loading, setLoading] = useState(true);

    /* =========================
       LOAD USER FROM STORAGE
    ========================= */

    useEffect(() => {

      const storedUser =
        localStorage.getItem("user");

      if (storedUser) {

        setUser(JSON.parse(storedUser));

      }

      setLoading(false);

    }, []);

    /* =========================
       LOGIN
    ========================= */

    const login = (data) => {

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      setUser(data.user);
    };

    /* =========================
       LOGOUT
    ========================= */

    const logout = () => {

      localStorage.removeItem("token");

      localStorage.removeItem("user");

      setUser(null);
    };

    return (

      <AuthContext.Provider
        value={{
          user,
          login,
          logout,
          loading,
        }}
      >

        {children}

      </AuthContext.Provider>
    );
  };

  /* Custom Hook */
  export const useAuth = () => {
    return useContext(AuthContext);
  };

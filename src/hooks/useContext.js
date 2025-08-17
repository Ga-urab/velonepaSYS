import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDev, setIsDev] = useState(false);
  const [userCode, setUserCode] = useState('');
  const [isOfficial, setIsOfficial] = useState('');
  const [isAuthChecked, setIsAuthChecked] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('loggedInUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (
          parsedUser &&
          typeof parsedUser === 'object' &&
          typeof parsedUser.code === 'string' &&
          parsedUser.code.trim() !== ''
        ) {
          setIsLoggedIn(true);
          setUserCode(parsedUser.code);
          setIsAdmin(parsedUser.code === 'admin');
          setIsDev(parsedUser.code === 'gaurab');
          setIsOfficial(parsedUser.code === "customerService");
        }
      } catch {
        // invalid JSON or error parsing, do nothing
      }
    }
    setIsAuthChecked(true);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        isAdmin,
        setIsAdmin,
        isDev,
        setIsDev,
        userCode,
        setUserCode,
        isAuthChecked,
        isOfficial,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

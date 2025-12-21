import { createContext, useContext, useState } from "react";

const NavbarContext = createContext(null);

const NavContext = ({ children }) => {
  const [navOpen, setNavOpen] = useState(false)
  return (
    <NavbarContext.Provider value={[navOpen, setNavOpen]}>
      {children}
    </NavbarContext.Provider>
  );
};

const useMyContext = () => useContext(NavbarContext);

// eslint-disable-next-line react-refresh/only-export-components
export { NavContext, useMyContext };

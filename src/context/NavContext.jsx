import { useState } from "react";
import { NavbarContext } from "./NavbarContext";

const NavContext = ({ children }) => {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <div>
      <NavbarContext.Provider value={[navOpen, setNavOpen]}>
        {children}
      </NavbarContext.Provider>
    </div>
  );
};

export default NavContext;

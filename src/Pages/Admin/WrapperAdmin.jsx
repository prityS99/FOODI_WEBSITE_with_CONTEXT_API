
import { useState } from "react";
import SidebarAdmin from "./SidebarAdmin"
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import NavbarAdmin
 from "./NavbarAdmin";
const WrapperAdmin = () => {
   const [open, setOpen] = useState(false);
  return (
    <>
      <Box>
           
           <NavbarAdmin onMenuClick={() => setOpen(true)} />     
           <SidebarAdmin open={open} onClose={() => setOpen(false)} />
     
           
           <Box sx={{ mt: 8, p: 2 }}>
             <Outlet />
           </Box>
         </Box>
    </>
  );
};

export default WrapperAdmin;
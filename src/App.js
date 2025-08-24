import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomeDashboard from "./pages/HomeDashboard";
import Leads from "./pages/Leads";
import Contacts from "./pages/Contacts";
import Accounts from "./pages/Accounts";
import { 
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemButton,
  Toolbar,
  AppBar,
  Typography,
  IconButton,
  InputBase
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import BuildIcon from "@mui/icons-material/Build"; // Service
import CampaignIcon from "@mui/icons-material/Campaign"; // Marketing
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart"; // Commerce
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";

const drawerWidth = 100;
const purpleMain = "#6931d4";   // Purple color used
const purpleLight = "#c3b7fa";
const purpleDark = "#2a1f6f";

const sidebarItems = [
  { label: "Home", icon: <HomeIcon />, path: "/" },
  { label: "Contacts", icon: <PeopleIcon />, path: "/contacts" },
  { label: "Accounts", icon: <AccountBoxIcon />, path: "/accounts" },
  { label: "Leads", icon: <BusinessCenterIcon />, path: "/leads" },
  { label: "Service", icon: <BuildIcon />, path: "/service" },
  { label: "Marketing", icon: <CampaignIcon />, path: "/marketing" },
  { label: "Commerce", icon: <ShoppingCartIcon />, path: "/commerce" },

  { label: "More", icon: <MoreHorizIcon />, path: "/more" },
];

export default function App() {
  return (
    <Router>
      <Box sx={{ display: "flex" }}>
        {/* Sidebar */}
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              bgcolor: purpleDark,
              color: purpleLight,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              pt: 2,
            },
          }}
          anchor="left"
        >
          <Toolbar />
          <List sx={{ width: "100%", textAlign: "center" }}>
            {sidebarItems.map(({ label, icon, path }) => (
              <ListItem disablePadding key={label} sx={{ mb: 2, flexDirection: "column", minHeight: 70 }}>
                <ListItemButton
                  component={Link}
                  to={path}
                  sx={{
                    flexDirection: "column",
                    color: "inherit",
                    px: 2,
                    py: 0,
                    width: "100%",
                    "&:hover": { bgcolor: purpleMain, color: "#fff" }
                  }}
                >
                  <ListItemIcon sx={{ justifyContent: "center", color: purpleLight, minWidth: 0, mb: 0.5 }}>
                    {icon}
                  </ListItemIcon>
                  <ListItemText primary={label} primaryTypographyProps={{ fontSize: 13, fontWeight: 600, textAlign: "center" }} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Drawer>

        {/* Main content */}
        <Box sx={{ flexGrow: 1 }}>
          {/* Topbar */}
          <AppBar position="static" sx={{ bgcolor: "#fff", boxShadow: "none" }}>
            <Toolbar sx={{ justifyContent: "space-between" }}>
              <Box sx={{ width: drawerWidth }} /> {/* Placeholder left for alignment */}

              {/* Center Search Bar */}
              <Box
                sx={{
                  position: "relative",
                  width: { xs: "50%", sm: "40%", md: "30%" },
                  border: `2px solid ${purpleMain}`,
                  borderRadius: 30,
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                  height: 40,
                  bgcolor: "#f4f2fb",
                }}
              >
                <SearchIcon sx={{ color: purpleMain, mr: 1 }} />
                <InputBase placeholder="Search…" inputProps={{ "aria-label": "search" }} sx={{ flex: 1, color: purpleMain }} />
              </Box>

              {/* Right icons */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <IconButton aria-label="settings" sx={{ color: purpleMain }}>
                  <SettingsIcon />
                </IconButton>
                <IconButton aria-label="notifications" sx={{ color: purpleMain }}>
                  <NotificationsIcon />
                </IconButton>
                <IconButton aria-label="profile" sx={{ color: purpleMain }}>
                  <AccountCircleIcon />
                </IconButton>
              </Box>
            </Toolbar>
          </AppBar>

          {/* Page content */}
          <Box sx={{ p: 4 }}>
            <Routes>
              <Route path="/" element={<HomeDashboard />} />
              <Route path="/leads" element={<Leads />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/accounts" element={<Accounts />} />
              {/* Add your other routes here */}
            </Routes>
          </Box>
        </Box>
      </Box>
    </Router>
  );
}


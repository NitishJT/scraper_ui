import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

const Navbar = () => {
  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", color: "#ff5722" }}>
          stratalis
        </Typography>
        <Box sx={{ display: "flex", gap: 2 }}>
          {[
            "Services",
            "Why Stratalis",
            "Pricing",
            "Use Cases",
            "Customers",
            "Blog",
            "About",
          ].map((item) => (
            <Button key={item} color="inherit">
              {item}
            </Button>
          ))}
          <Button variant="contained" color="primary" sx={{ borderRadius: 20 }}>
            Estimate My Project
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

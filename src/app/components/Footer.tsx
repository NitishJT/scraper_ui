import { Box, Typography } from "@mui/material";

const Footer = () => (
  <Box
    sx={{
      bgcolor: "#0f0f0f",
      color: "#aaa",
      textAlign: "center",
      py: 3,
      mt: 10,
    }}
  >
    <Typography variant="body2">
      © {new Date().getFullYear()} Stratalis. All rights reserved.
    </Typography>
  </Box>
);

export default Footer;

"use client";
import { Box, Container, Typography } from "@mui/material";
import AppBar from "../components/Menu";
import Layer from "../components/Layer";
import Footer from "../components/Footer";

export default function ComingSoonPage() {
  return (
    <div>
      <AppBar />
      <Layer />
      <Box sx={{ py: 8, bgcolor: "#f9fafb" }}>
        <Container sx={{ textAlign: "center" }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Coming Soon 🚀
          </Typography>
          <Typography variant="body1">
            We’re building something powerful here. Stay tuned!
          </Typography>
        </Container>
      </Box>
      <Footer />
    </div>
  );
}

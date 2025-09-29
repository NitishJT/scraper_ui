"use client";
import { Box, Container, Typography, TextField, Button } from "@mui/material";
import AppBar from "../components/Menu";
import Layer from "../components/Layer";
import Footer from "../components/Footer";

export default function UrlToolPage() {
  return (
    <div>
      <AppBar />
      <Layer />
      <Box sx={{ py: 8, bgcolor: "#f9fafb" }}>
        <Container sx={{ textAlign: "center", maxWidth: 600 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            URL Processor
          </Typography>
          <TextField
            fullWidth
            label="Enter website URL"
            variant="outlined"
            sx={{ mb: 3 }}
          />
          <Button variant="contained">Process URL</Button>
        </Container>
      </Box>
      <Footer />
    </div>
  );
}

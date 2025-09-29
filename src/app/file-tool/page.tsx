"use client";
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import AppBar from "../components/Menu";
import Layer from "../components/Layer";
import Footer from "../components/Footer";

export default function FileToolPage() {
  return (
    <div>
      <AppBar />
      <Layer />
      <Box sx={{ py: 8, bgcolor: "#f9fafb" }}>
        <Container sx={{ textAlign: "center" }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            File Analyzer
          </Typography>
          <Stack spacing={2} alignItems="center" sx={{ mt: 2 }}>
            <Button variant="contained" component="label">
              Upload File
              <input hidden type="file" accept=".csv,.pdf,.docx" />
            </Button>
            <Typography variant="body2" color="text.secondary">
              Supported formats: .csv, .pdf, .docx
            </Typography>
          </Stack>
        </Container>
      </Box>
      <Footer />
    </div>
  );
}

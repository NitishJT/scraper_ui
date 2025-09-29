"use client";
import { Box, Container, Typography, Card, CardContent } from "@mui/material";
import { useRouter } from "next/navigation";

const Features = () => {
  const router = useRouter();

  return (
    <Box sx={{ py: 12, bgcolor: "#f9fafb", width: "100%" }}>
      <Container>
        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          gutterBottom
          sx={{ mb: 2 }}
        >
          Anything you can do in your browser, we can do with code
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          color="text.secondary"
          sx={{ mb: 8 }}
        >
          Automate workflows, save time, and focus on what matters most.
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 4,
            flexWrap: "wrap",
          }}
        >
          {/* ✅ Card 1: URL Tool */}
          <Card
            sx={{
              width: 300,
              cursor: "pointer",
              textAlign: "center",
              borderRadius: 4,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-6px)", boxShadow: 6 },
            }}
            onClick={() => router.push("/url-tool")}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom>
                URL Processor
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Enter a website URL and get instant insights.
              </Typography>
            </CardContent>
          </Card>

          {/* ✅ Card 2: File Upload Tool */}
          <Card
            sx={{
              width: 300,
              cursor: "pointer",
              textAlign: "center",
              borderRadius: 4,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-6px)", boxShadow: 6 },
            }}
            onClick={() => router.push("/file-tool")}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom>
                File Analyzer
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Upload CSV, PDF, or DOCX and extract useful data.
              </Typography>
            </CardContent>
          </Card>

          {/* ✅ Card 3: Coming Soon */}
          <Card
            sx={{
              width: 300,
              cursor: "pointer",
              textAlign: "center",
              borderRadius: 4,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-6px)", boxShadow: 6 },
            }}
            onClick={() => router.push("/coming-soon")}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Coming Soon
              </Typography>
              <Typography variant="body2" color="text.secondary">
                New features are on the way.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
};

export default Features;

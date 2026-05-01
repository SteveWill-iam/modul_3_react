import { Typography, Container, Paper, Box } from "@mui/material";

export default function HomePage() {
  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Selamat Datang di Portal Forum
          </Typography>
          <Typography variant="body1">
            Ini adalah halaman utama aplikasi Anda. Silakan navigasi ke menu 
            <strong> Posts</strong> untuk melihat diskusi atau ke 
            <strong> Learning Hooks</strong> untuk melihat hasil latihan React Hooks Anda.
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}
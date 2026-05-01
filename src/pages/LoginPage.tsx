import { Box, Button, TextField, Typography, Container, Paper, Alert } from "@mui/material";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { authActions } from "../store/authSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  
  // State untuk menangani error dan loading
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      // 1. Melakukan hit API login sesuai referensi App.tsx
      const response = await axios.post("http://localhost:5173/api/auth/login", {
        email,
        password,
      });

      if (response.status === 200) {
        // 2. Jika berhasil, kita ambil data user terbaru dari endpoint /me
        // karena biasanya login hanya mengembalikan token/status sukses
        const userRes = await axios.get("http://localhost:5173/api/auth/me", {
            // Jika API membutuhkan kredensial/cookie, pastikan backend mendukungnya
            withCredentials: true 
        });

        const userInfo = userRes.data.user;

        // 3. Simpan data user asli dari API ke Redux
        dispatch(authActions.setUserInfo(userInfo));

        // 4. Arahkan ke halaman utama
        navigate("/");
      }
    } catch (err: any) {
      // Menampilkan pesan error dari server jika login gagal
      const message = err.response?.data?.message || "Login gagal. Periksa kembali email dan password Anda.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8 }}>
        <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Typography component="h1" variant="h5">
            Sign In
          </Typography>
          
          {/* Menampilkan pesan error jika login salah */}
          {error && <Alert severity="error" sx={{ width: '100%', mt: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleLogin} sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              autoComplete="current-password"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Sign In"}
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
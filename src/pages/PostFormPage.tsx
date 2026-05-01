import { useState, useEffect } from "react";
import { Box, Button, TextField, Typography, Container, Paper, Stack } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function PostFormPage() {
  const { id } = useParams(); // Ambil ID dari URL jika sedang mode Edit
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  // Jika ada ID, ambil data lama untuk di-edit
  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5173/api/post/${id}`)
        .then(res => {
          const post = res.data.data || res.data;
          setTitle(post.title);
          setContent(post.content);
        })
        .catch(err => console.error("Gagal mengambil data post", err));
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = { title, content };

    try {
      if (id) {
        // Mode Edit
        await axios.put(`http://localhost:5173/api/post/${id}`, payload);
      } else {
        // Mode Tambah Baru
        await axios.post("http://localhost:5173/api/post", payload);
      }
      navigate("/posts"); // Kembali ke daftar post setelah sukses
    } catch (error) {
      alert("Gagal menyimpan post. Pastikan Anda sudah login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          {id ? "Edit Post" : "Tambah Post Baru"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <TextField
              label="Judul Post"
              fullWidth
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <TextField
              label="Konten"
              fullWidth
              required
              multiline
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button 
                variant="contained" 
                type="submit" 
                disabled={loading}
              >
                {loading ? "Menyimpan..." : "Simpan"}
              </Button>
              <Button variant="outlined" onClick={() => navigate(-1)}>
                Batal
              </Button>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
}
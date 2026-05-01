import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "./hooks/useAppSelector";

interface Post {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  user?: { name: string };
}

const fetchPosts = async (): Promise<Post[]> => {
  try {
    const response = await axios.get("http://localhost:5173/api/post");
    const result = response.data.data || response.data.records || response.data;
    return Array.isArray(result) ? result : [];
  } catch (error) {
    console.error("Gagal fetch data:", error);
    return [];
  }
};

export default function PostList() {
  const [searchTerm, setSearchTerm] = useState("");
  const userInfo = useAppSelector((state) => state.auth.userInfo); // Ambil data login

  //navigasi postDetail
  const navigate = useNavigate();
  const goToPostDetail = (id: string) => {
    navigate(`/posts/${id}`);
  };

  // State baru sesuai permintaanmu
  const [sortBy, setSortBy] = useState<'title' | 'userName' | 'createdAt' | undefined>('createdAt');
  const [isSortAscending, setSortAscending] = useState(false);

  const { data: posts = [], isLoading, refetch, isFetching } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  // 1. LOGIKA SORTING (Sesuai draft kamu dengan perbaikan sintaks)
  const sortedPosts = useMemo(() => {
    if (sortBy === undefined) {
      return posts;
    }

    const result = [...posts];
    const direction = isSortAscending ? 1 : -1;

    result.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title > b.title ? direction : -direction;
        case 'userName':
          // Gunakan optional chaining (?.) dan default string agar tidak crash
          const nameA = a.user?.name || "";
          const nameB = b.user?.name || "";
          return nameA > nameB ? direction : -direction;
        case 'createdAt':
          return a.createdAt > b.createdAt ? direction : -direction;
        default:
          return 0;
      }
    });
    return result;
  }, [posts, sortBy, isSortAscending]);

  // 2. LOGIKA FILTER (Dijalankan setelah sorting atau sebelum, hasilnya sama)
  const finalDisplayPosts = useMemo(() => {
    return sortedPosts.filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [sortedPosts, searchTerm]);

  if (isLoading) return <div style={{ color: 'white', padding: '20px' }}>Memuat data...</div>;

  return (
    <div style={{ marginTop: '20px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginBottom: '15px', alignItems: 'center' }}>
        <h4 style={{ color: 'black', margin: 0 }}>Daftar Postingan</h4>

        {/* TOMBOL ADD POST: Muncul hanya jika sudah login */}
        {userInfo && (
          <button
            onClick={() => navigate("/posts/add")}
            style={{ ...buttonStyle, backgroundColor: '#4caf50', color: 'white', border: 'none' }}
          >
            + Tambah Post Baru
          </button>
        )}

        {/* Input Pencarian */}
        <input
          type="text"
          placeholder="Cari judul..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={inputStyle}
        />

        {/* Dropdown untuk memilih kolom Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          style={selectStyle}
        >
          <option value="createdAt">Urutkan: Tanggal</option>
          <option value="title">Urutkan: Judul</option>
          <option value="userName">Urutkan: Penulis</option>
        </select>

        {/* Toggle Arah Sort */}
        <button onClick={() => setSortAscending(!isSortAscending)} style={buttonStyle}>
          {isSortAscending ? "Ascending ↑" : "Descending ↓"}
        </button>

        <button onClick={() => refetch()} style={buttonStyle}>
          {isFetching ? "..." : "Refresh"}
        </button>
      </div>

      <div style={{ overflowX: 'auto', backgroundColor: '#fff', borderRadius: '8px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#333' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
              <th style={tableHeaderStyle}>Tanggal</th>
              <th style={tableHeaderStyle}>Penulis</th>
              <th style={tableHeaderStyle}>Judul Post</th>
              <th style={tableHeaderStyle}>Konten</th>
            </tr>
          </thead>
          <tbody>
            {finalDisplayPosts.length > 0 ? (
              finalDisplayPosts.map((post) => (
                <tr key={post.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={tableCellStyle}>{new Date(post.createdAt).toLocaleDateString('id-ID')}</td>
                  <td style={tableCellStyle}>
                    <span style={badgeStyle}>{post.user?.name || "Anonim"}</span>
                  </td>
                  <td style={{ ...tableCellStyle, fontWeight: 'bold' }}>{post.title}</td>
                  <td style={contentCellStyle}>
                    {post.content.length > 100 ? post.content.substring(0, 100) + "..." : post.content}
                  </td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => goToPostDetail(post.id)}>Detail</button>

                    {/* TOMBOL EDIT: Muncul hanya jika sudah login */}
                    {userInfo && (
                      <button
                        onClick={() => navigate(`/posts/edit/${post.id}`)}
                        style={{ ...actionButtonStyle, backgroundColor: '#ffc107', color: '#000' }}
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </tr>
              ))
            ) : (
              <tr><td colSpan={4} style={{ padding: '40px', textAlign: 'center' }}>Data tidak ditemukan.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Tambahan style agar dropdown rapi
const selectStyle: React.CSSProperties = {
  padding: '8px',
  borderRadius: '4px',
  border: '1px solid #ccc',
  cursor: 'pointer'
};

const inputStyle: React.CSSProperties = {
  padding: '8px 12px',
  borderRadius: '4px',
  border: '1px solid #ccc',
  width: '200px'
};

// ... (Styles di bawah tetap sama seperti kode kamu)
const buttonStyle: React.CSSProperties = {
  padding: '8px 16px',
  backgroundColor: '#ffffff',
  color: '#222222',
  border: '1px solid #ccc',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '0.8rem',
  minWidth: '120px'
};

const badgeStyle: React.CSSProperties = {
  backgroundColor: '#e7f0ff',
  color: '#0056b3',
  padding: '4px 8px',
  borderRadius: '4px',
  fontSize: '0.8rem',
  fontWeight: 'bold'
};

const contentCellStyle: React.CSSProperties = {
  padding: '15px',
  color: '#666',
  fontSize: '0.85rem',
  lineHeight: '1.4'
};

const tableHeaderStyle: React.CSSProperties = {
  padding: '12px 15px',
  textAlign: 'left',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  color: '#495057'
};

const tableCellStyle: React.CSSProperties = {
  padding: '15px',
  verticalAlign: 'top',
  borderBottom: '1px solid #f1f1f1'
};

const actionButtonStyle: React.CSSProperties = {
  padding: '5px 10px',
  cursor: 'pointer',
  borderRadius: '4px',
  border: '1px solid #ddd',
  backgroundColor: '#fff'
};
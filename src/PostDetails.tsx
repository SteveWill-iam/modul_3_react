import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

type Post = {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    user?: {
        name: string;
    };
}

const fetchPostById = async (id: string | undefined): Promise<Post> => {
    if (!id) throw new Error("ID tidak ditemukan");
    const response = await axios.get(`http://localhost:5173/api/post/${id}`);
    // Menyesuaikan dengan pola PostList: ambil dari .data jika ada wrapper
    return response.data.data || response.data;
};

export default function PostDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const goBack = () => {
        navigate(-1);
    };

    const { data: post, isLoading, isError } = useQuery({
        queryKey: ['post', id],
        queryFn: () => fetchPostById(id),
        enabled: !!id, // Hanya jalankan jika id ada
    });

    if (isLoading) return <div style={{ color: 'white', padding: '20px' }}>Memuat detail postingan...</div>;

    if (isError || !post) return <div style={{ color: 'white', padding: '20px' }}>Postingan tidak ditemukan!</div>;

    return (
        <div style={{ padding: '20px', color: 'white', maxWidth: '800px' }}>
            <button
                onClick={() => goBack()}
                style={{ marginBottom: '20px', cursor: 'pointer' }}
            >
                ← Kembali
            </button>

            <article style={{ background: '#222', padding: '30px', borderRadius: '8px' }}>
                <h1 style={{ color: '#646cff' }}>{post.title}</h1>
                <div style={{ marginBottom: '20px', fontSize: '0.9rem', color: '#888' }}>
                    Oleh: <strong>{post.user?.name || "Anonim"}</strong> |
                    Dibuat: {new Date(post.createdAt).toLocaleDateString('id-ID')}
                </div>
                <hr style={{ borderColor: '#444' }} />
                <p style={{ lineHeight: '1.6', fontSize: '1.1rem', marginTop: '20px' }}>
                    {post.content}
                </p>
            </article>
        </div>
    );
}
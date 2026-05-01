import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/useAppSelector';
const PostFormPage = lazy(() => import('../pages/PostFormPage'));

// Import Pages
const HomePage = lazy(() => import('../pages/HomePage')); // Halaman baru
const LearningHooksPage = lazy(() => import('../LearningHooks')); // Nama diubah kembali agar spesifik
const PostListPage = lazy(() => import('../PostList'));
const PostDetailPage = lazy(() => import('../PostDetails'));
const LoginPage = lazy(() => import('../pages/LoginPage'));

export const AppRoutes = () => {
    const userInfo = useAppSelector(state => state.auth.userInfo);

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                {/* Halaman Utama */}
                <Route path="/" element={<HomePage />} />

                {/* Halaman Latihan Hooks */}
                <Route path="/learning-hooks" element={<LearningHooksPage />} />

                {/* Rute Post */}
                <Route path="/posts" element={<PostListPage />} />
                <Route path="/posts/:id" element={<PostDetailPage />} />

                {/* Rute Login: Logic redirect jika sudah login */}
                <Route
                    path="/login"
                    element={!userInfo ? <LoginPage /> : <Navigate to="/" />}
                />
                
                {userInfo && (
                    <>
                        <Route path="/posts/add" element={<PostFormPage />} />
                        <Route path="/posts/edit/:id" element={<PostFormPage />} />
                    </>
                )}
            </Routes>
        </Suspense>
    );
};
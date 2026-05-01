import { Toolbar, AppBar, Button, Box, Stack, Avatar, Typography } from "@mui/material"; // Tambahkan Avatar & Typography
import type { PropsWithChildren } from "react";
import { useAppSelector } from "../hooks/useAppSelector";
import { useAppDispatch } from "../hooks/useAppDispatch"; // Tambahkan ini
import { authActions } from "../store/authSlice"; // Tambahkan ini
import { Link, useNavigate } from "react-router-dom"; // Tambahkan useNavigate

export function Layout(props: PropsWithChildren) {
    const userInfo = useAppSelector(state => state.auth.userInfo);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(authActions.setUserInfo(undefined)); // Hapus data user dari store
        navigate("/login"); // Arahkan ke halaman login
    };

    return (
        <Stack sx={{ minHeight: '100vh', width: '100vw', bgcolor: '#f5f5f5' }}>
            <AppBar position="static">
                <Toolbar>
                    <Box sx={{ ml: 2, display: 'flex', gap: 2 }}>
                        <Link to="/" style={{ textDecoration: 'none' }}>
                            <Button sx={{ color: 'white' }}>Home</Button>
                        </Link>
                        <Link to="/posts" style={{ textDecoration: 'none' }}>
                            <Button sx={{ color: 'white' }}>Posts</Button>
                        </Link>
                        <Link to="/learning-hooks" style={{ textDecoration: 'none' }}>
                            <Button sx={{ color: 'white' }}>Hooks Lab</Button>
                        </Link>
                    </Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ flexGrow: 1 }}>
                        {/* Nama Aplikasi */}
                        <Typography variant="h6" component="div">
                            My App
                        </Typography>

                        <Box>
                            {!userInfo ? (
                                <Link to='/login' style={{ textDecoration: 'none' }}>
                                    <Button sx={{ color: 'white' }}>Login</Button>
                                </Link>
                            ) : (
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <Typography variant="body1" sx={{ color: 'white' }}>
                                        {userInfo.name}
                                    </Typography>
                                    <Avatar alt={userInfo.name} src="" />
                                    {/* Tombol Logout */}
                                    <Button
                                        variant="contained"
                                        color="error"
                                        size="small"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </Button>
                                </Stack>
                            )}
                        </Box>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Area konten utama aplikasi*/}
            <Box component="main" sx={{ p: 3, flexGrow: 1 }}>
                {props.children}
            </Box>
        </Stack>
    );
}
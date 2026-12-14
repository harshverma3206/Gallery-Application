import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Routes, Route, Navigate } from "react-router-dom";
import { fetchMe } from "./features/auth/authSlice";
import AuthPage from "./pages/AuthPage";
import Post from "./pages/Post";
import UploadFile from "./pages/UploadFile";

export default function App() {
  const dispatch = useDispatch();
  const { user, checked } = useSelector((s) => s.auth);

  useEffect(() => { dispatch(fetchMe()); }, [dispatch]);

  if (!checked) return <p className="p-6">Loading…</p>;

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <AuthPage />} />
      <Route path="/" element={user ? <Post /> : <Navigate to="/login" />} />
      <Route path="/create-post" element={user ? <UploadFile /> : <Navigate to="/login" />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

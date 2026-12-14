import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RxCross2 } from "react-icons/rx";
import UploadPageButton from "../components/UploadPageButton";
import { logout } from "../features/auth/authSlice";
import { fetchPosts, deletePost } from "../features/posts/postsSlice";

const Post = () => {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const { items, loading, error } = useSelector((s) => s.posts);

  useEffect(() => { dispatch(fetchPosts()); }, [dispatch]);

  return (
    <div className="flex flex-col items-center">
      <header className="flex w-full items-center gap-4 bg-white px-6 py-4 shadow-sm">
        <h1 className="text-lg font-bold">My photos</h1>
        <span className="ml-auto truncate text-sm text-slate-500">{user.email}</span>
        <button onClick={() => dispatch(logout())} className="rounded-md border border-slate-300 px-3 py-1.5">
          Log out
        </button>
      </header>

      {error && <p className="p-4 text-red-600">{error}</p>}

      <div className="gallery-grid">
        {items.map((item) => (
          <figure className="gallery-item relative" key={item._id}>
            <button
              aria-label="Delete photo"
              onClick={() => window.confirm("Delete this photo?") && dispatch(deletePost(item._id))}
              className="absolute right-3 top-3 rounded-full bg-red-500 p-1 text-white active:scale-85"
            >
              <RxCross2 size={12} />
            </button>
            <img src={item.image} alt={item.caption || "Uploaded photo"} />
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>

      {!items.length && <p>{loading ? "Loading…" : "No Post Available..."}</p>}
      <UploadPageButton />
    </div>
  );
};

export default Post;

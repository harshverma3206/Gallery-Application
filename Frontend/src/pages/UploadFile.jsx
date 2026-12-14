import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import PostPageButton from "../components/PostPageButton";
import { addPost } from "../features/posts/postsSlice";

const UploadFile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { uploading, error } = useSelector((s) => s.posts);

  const submitHandler = async (e) => {
    e.preventDefault();
    const result = await dispatch(addPost(new FormData(e.target)));
    if (addPost.fulfilled.match(result)) navigate("/");
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <form onSubmit={submitHandler} className="flex w-100 max-w-sm flex-col gap-3 rounded-lg border border-blue-400 bg-white p-7 shadow">
        <input
          type="file" name="image" accept="image/*" required aria-label="Photo"
          className="cursor-pointer text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-medium file:text-blue-600 hover:file:bg-blue-100"
        />
        <input
          type="text" name="caption" placeholder="Enter Caption" aria-label="Caption"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={uploading} className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60">
          {uploading ? "Uploading…" : "Upload"}
        </button>
      </form>
      <PostPageButton />
    </div>
  );
};

export default UploadFile;

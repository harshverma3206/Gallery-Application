import { useNavigate } from "react-router-dom";
import { IoCaretBackOutline } from "react-icons/io5";

const PostPageButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/")}
      aria-label="Back to gallery"
      className="fixed bottom-25 right-1/2 translate-x-1/2 rounded-full bg-blue-600 p-5 text-amber-50"
    >
      <IoCaretBackOutline />
    </button>
  );
};

export default PostPageButton;

import { useNavigate } from "react-router-dom";
import { GoPlus } from "react-icons/go";

const UploadPageButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/create-post")}
      aria-label="Upload a photo"
      className="fixed bottom-25 right-1/2 translate-x-1/2 rounded-full bg-blue-600 p-5 text-amber-50"
    >
      <GoPlus size={25} />
    </button>
  );
};

export default UploadPageButton;

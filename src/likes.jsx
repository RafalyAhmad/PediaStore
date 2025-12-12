import { useEffect, useState } from "react";
import "./index.css";

function Likes() {
  const [totalLike, setTotalLike] = useState(() => {
    const storedLikes = localStorage.getItem("totalLike");
    return storedLikes !== null ? parseInt(storedLikes, 10) : 0;
  });

  const [totalDislike, setTotalDislike] = useState(() => {
    const storedDislikes = localStorage.getItem("totalDislike");
    return storedDislikes !== null ? parseInt(storedDislikes, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem("totalLike", totalLike);
  }, [totalLike]);

  useEffect(() => {
    localStorage.setItem("totalDislike", totalDislike);
  }, [totalDislike]);

  const plusLike = () => {
    setTotalLike(totalLike + 1);
  };

  const plusDislike = () => {
    setTotalDislike(totalDislike + 1);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <p>Halaman Like Ahmad Rafaly</p>
      <span>
        <button onClick={plusLike} className="bg-blue-400">
          👍 {totalLike}
        </button>
      </span>
      <span>
        <button onClick={plusDislike} className="bg-red-400">
          👎 : {totalDislike}
        </button>
      </span>
    </div>
  );
}

export default Likes;

import { useSelector } from "react-redux";
import { selectPostById } from "../slices/postSlice";
import PostAuthor from "./PostAuthor";
import Time from "./Time";
import Reactions from "./Reactions";
import { useNavigate } from "react-router-dom";

const PostExcerpts = ({ postId }) => {
  const post = useSelector((state) => selectPostById(state, postId));
  const navigate = useNavigate();
  const handleNavigate = (id) => {
    navigate(`/post/${id}`);
  };

  return (
    <div>
      <h5
        onClick={() => handleNavigate(post)}
        style={{
          cursor: "pointer",
        }}
      >
        {post.title}
      </h5>
      <p>
        <PostAuthor userID={post.userId} />
      </p>
      <Time timeStamp={post.date} />
      <Reactions post={post} />
    </div>
  );
};

export default PostExcerpts;

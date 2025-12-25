import PostAuthor from "./PostAuthor";
import Time from "./Time";
import Reactions from "./Reactions";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectPostById } from "../slices/postSlice";

const SinglePost = () => {
  const { id } = useParams();
  const post = useSelector((state) => selectPostById(state, Number(id)));

  return (
    <>
      {post ? (
        <>
          <h5>{post.title}</h5>
          <p>
            <PostAuthor userID={post.userId} />
          </p>
          <Time timeStamp={post.date} />
          <Reactions post={post} />
        </>
      ) : (
        <>Post Not Found</>
      )}
    </>
  );
};

export default SinglePost;

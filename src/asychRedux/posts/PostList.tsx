import { useSelector } from "react-redux";
import {
  selectPostIds,
  getPostError,
  getPostStatus,
  selectPostById,
} from "../slices/postSlice";
import PostAuthor from "./PostAuthor";
import Time from "./Time";
import Reactions from "./Reactions";
import { useNavigate } from "react-router-dom";
import PostExcerpts from "./PostExcerpts";

const PostList = () => {
  const navigate = useNavigate();
  const posts = useSelector(selectPostIds);
  const postStatus = useSelector(getPostStatus);
  const error = useSelector(getPostError);

  const handleNavigate = (id) => {
    navigate(`/post/${id}`);
  };

  let content;
  if (postStatus === "loading") {
    content = <p>Loding...</p>;
  } else if (postStatus === "successed") {
    content = posts.map((post) => (
      
      <PostExcerpts key={post} postId={post} />
    ));
  } else if (postStatus === "failed") {
    content = <p>{error}</p>;
  }

  return (
    <>
      <div>
        <h2>Posts</h2>
        {content}
      </div>
    </>
  );
};

export default PostList;

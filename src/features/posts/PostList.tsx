import { useSelector } from "react-redux";
import { selectAllPosts } from "../../slices/postSlice";
import PostAuthor from "./PostAuthor";
import Time from "./Time";
import Reactions from "./Reactions";

const PostList = () => {
  const posts = useSelector(selectAllPosts);

  return (
    <>
      <div>
        <h2>Posts</h2>
        {posts
          .slice()
          .sort((a, b) => b.date.localeCompare(a.date)) //localeCompare - used to compare two strings in a locale-sensitive manner.
          .map((post) => (
            <div key={post.id}>
              <h5>{post.title}</h5>
              <p>
                <PostAuthor userID={post.userID} />
              </p>
              <Time timeStamp={post.date} />
              <Reactions post={post} />
            </div>
          ))}
      </div>
    </>
  );
};

export default PostList;

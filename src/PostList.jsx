import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "./redux/postsSlice";

function PostList() {

  const dispatch = useDispatch();
  const { posts, status, error } = useSelector((state) => state.posts);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchPosts(5));
    }
  }, [status, dispatch]);
  return (
    <>
    <p>{status}</p>
    <p>{error}</p>
    <ul>
      {/* {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))} */}
    </ul>
    </>
  );
}

export default PostList
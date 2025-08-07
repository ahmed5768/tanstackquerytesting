import { useEffect, useState } from "react";
import { fetchDataOld } from "../API/APIOld";

export const FetchOld = () => {
  const [post, setPost] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isError, setIsEroor] = useState(false);

  const getPostData = async () => {
    try {
      const res = await fetchDataOld();
      console.log(res);
      if (res.status === 200) {
        setPost(res.data);
        setLoading(false)
    }
      // res.status === 200 ? setPost(res.data) : []
      // setLoading(false)
    } catch (error) {
      console.log(error);
      setIsEroor(true);
      setLoading(false);
    }
  };
  useEffect(() => {
    getPostData();
  }, []);

  if (loading) return <p>Loading</p>;
  if (isError) return <p>Something went wrong</p>;

  return (
    <div>
      <ul className="section-accordion">
        {post.map((curEle) => {
          const { id, title, body } = curEle;
          return (
            <li key={id}>
              <p>{id}</p>
              <p>{title}</p>
              <p>{body}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

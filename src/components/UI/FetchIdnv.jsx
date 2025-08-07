import { useQuery } from "@tanstack/react-query";
import { fetchIndvPost } from "../../API/API";
import { useParams } from "react-router-dom";
import { NavLink } from "react-router-dom";

export const FetchIdnv = () => {
  const { id } = useParams();

  const { data, isError, isLoading, error } = useQuery({
    queryKey: ["posts", id],
    queryFn: () => fetchIndvPost(id),
    // staleTime: 5000,
    gcTime: 5000,
    // refetchInterval: 1000,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message || "Something went wrong!"}</p>;

  return (
    <div className="section-accordion">
      <h1>Post ID number - {id}</h1>
      <div>
        <p>{data.id}</p>
        <p>{data.title}</p>
        <p>{data.body}</p>
        {/* <h1>hello {id}</h1> */}
      </div>
      <NavLink to="/rq">
        <button>Go Back</button>
      </NavLink>
    </div>
  );
};

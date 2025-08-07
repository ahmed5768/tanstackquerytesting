import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchUser } from "../API/API";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

export const InfinitScroll = () => {
  const { data, hasNextPage, fetchNextPage, status, isFetchNextPageError } =
    useInfiniteQuery({
      queryKey: ["users"],
      queryFn: fetchUser,
      getNextPageParam: (lastPage, allPages) => {
        console.log("lastpage", lastPage, allPages);
        return lastPage.length === 10 ? allPages.length + 1 : undefined;
      },
    });

  //   const handleScroll = () => {
  //     const bottom =
  //       window.innerHeight + window.scrollY >=
  //       document.documentElement.scrollHeight - 1;

  //       if(bottom && hasNextPage){
  //         fetchNextPage()
  //       }
  //   };

  const { ref, inView } = useInView({
    threshold: 1,
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  if (status === "lodaing") return <h1>Lodaing...</h1>;
  if (status === "error") return <h1>Error Fetch Data</h1>;
  return (
    <div>
      <h1>infinite Scroll</h1>
      {data?.pages?.map((page, index) => (
        <ul key={index}>
          {page.map((user) => (
            <li key={user.id} className="p-6 rounded-sm border border-white">
              <p>{user.login}</p>
              <img
                src={user.avatar_url}
                alt={user.login}
                className="w-[50px] h-[50px]"
              />
            </li>
          ))}
        </ul>
      ))}
      <div ref={ref} className="p-20 items-center text-2xl text-white">
        {isFetchNextPageError
          ? "Loading more..."
          : hasNextPage
          ? "Scroll down to load more"
          : "No more user"}
      </div>
    </div>
  );
};

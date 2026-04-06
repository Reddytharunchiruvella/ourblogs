import Banner from "../../Components/Banner/Banner";
import TrendingBlog from "../../Components/TrendingBlogs/Trendingblog";
import blogs from "../../Utils/MockData";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Banner />
      <div className="my-2">
        <h1 className="text-center my-4">Read Blogs From</h1>
        <div className="d-flex justify-content-evenly">
          <Link to={"/Blogs/Programming"}>
            <div className="card" style={{ width: `18rem` }}>
              <img
                src="/public/Media/programming.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Programming</h5>
              </div>
            </div>
          </Link>
          <Link to={"/Blogs/Cooking"}>
            <div className="card" style={{ width: `18rem` }}>
              <img
                src="/public/Media/cooking.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Cooking</h5>
              </div>
            </div>
          </Link>
          <Link to={"/Blogs/Workouts"}>
            <div className="card" style={{ width: `18rem` }}>
              <img
                src="/public/Media/Fitness.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Workouts</h5>
              </div>
            </div>
          </Link>
        </div>
      </div>

      <div className="trending-blogs-section">
        <h1 className="text-center my-4">Trending Blogs</h1>
        <div className="all-trending-blogs d-flex justify-content-evenly flex-wrap row-gap-2">
          {blogs.map((blog) => (
            <TrendingBlog blog={blog} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;

import Navbar from "./components/Navbar";
const Home = () => {
  return (
    <>
      <Navbar />

      <div className="p-10 text-center">
        <h1 className="text-5xl font-bold">
          Welcome to Zingereizer Cafe
        </h1>

        <p className="mt-4 text-gray-600">
          Burgers, Wraps, Sandwiches & More
        </p>
      </div>
    </>
  );
};

export default Home;
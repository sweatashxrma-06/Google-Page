import { useState } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");

  const handleSearch = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/search", { query });
      setResponse(res.data.message);
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-white text-center px-4">
      <div className="absolute top-4 right-8 space-x-4 text-sm text-gray-700">
        <a href="#">Gmail</a>
        <a href="#">Images</a>
        <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Sign in</button>
      </div>

      <img
        src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png"
        alt="Google"
        className="w-60 mb-6"
      />

      <div className="w-full max-w-xl">
        <input
          type="text"
          placeholder="Search Google or type a URL"
          className="w-full px-5 py-3 border rounded-full focus:outline-none shadow"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="flex justify-center mt-6 gap-4">
          <button
            onClick={handleSearch}
            className="bg-gray-100 px-4 py-2 rounded hover:border"
          >
            Google Search
          </button>
          <button className="bg-gray-100 px-4 py-2 rounded hover:border">
            I'm Feeling Lucky
          </button>
        </div>
      </div>

      {response && <p className="mt-8 text-gray-600">{response}</p>}

      <footer className="absolute bottom-0 w-full py-4 border-t text-sm text-gray-600 flex justify-center space-x-6">
        <a href="#">Advertising</a>
        <a href="#">Business</a>
        <a href="#">How Search Works</a>
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
      </footer>
    </div>
  );
}

export default App;
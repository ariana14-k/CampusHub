import { useState, useEffect } from "react";
import Header from "./components/Header";
import EventCard from "./components/EventCard";
import "./App.css"

function App() {
  const university = "University of Prishtina";
  const numberOfEvents = 6;

  // const getMessage = () => {
  //   return "Welcome to CampusHub!"
  // }

  const [count, setCount] = useState(0);
  const [likes, setLikes] = useState(0);

  const [search, setSearch] = useState("");
  const [name, setName] = useState("");


  const events = [
    { id: 1, name: "Web Development Workshop" },
    { id: 2, name: "Career Day" },
    { id: 3, name: "Programming Club Meeting" }
  ];

  const isLoggedIn = true;

  function handleSubmit(e) {
    e.preventDefault();

    alert(`Hello, ${name}`);
    setName("");
  }

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
useEffect(() => {
  const timer = setTimeout(() => {

    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => {
        if (!response.ok) {
          throw new Error("Error while fetching data");
        }

        return response.json();
      })
      .then(data => {
        setPosts(data);
      })
      .catch(error => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });

  }, 500);

  return () => clearTimeout(timer);

}, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }



  return (
    <>
      <Header />
      {/* <h1 className="heading">{getMessage()}</h1> */}
      <img src="./assets/hero.png" alt="Hero image" />
      <br />
      <p>{university}</p>
      <p>Number of events: {numberOfEvents}</p>
      <p>{10 + 5}</p>


      <div>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase count</button>
      </div>

      <div>
        <h2>Likes: {likes}</h2>
        <button onClick={() => setLikes(likes + 1)}>Like</button>

      </div>

      <div>
        {events.map((event) => (
          <p key={event.id}>{event.name}</p>
        ))}
      </div>
      {isLoggedIn && <h2>Welcome back!</h2>}
      {isLoggedIn ? (
        <p>You are logged in</p>
      ) : (
        <p>Please log in</p>
      )}

      <div>
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search event..."
        />
        <p>Searched event: {search}</p>
      </div>

      <form onSubmit={handleSubmit}>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)}
          placeholder="Type name..."
        />
        <button type="submit">Submit</button>
      </form>
      <div>
        <h2>Postimet</h2>

        {posts.slice(0, 5).map(post => (
          <div key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>

      <EventCard
        name="Web Development Workshop"
        date="December 7"
        description="Learn modern web development"
      />

      <EventCard
        name="Career Day"
        date="December 10"
        description="Learn more about new jobs"
      />

      <EventCard
        name="Programming Club Meeting"
        date="December 20"
        description="Discuss about programming"
      />
    </>
  );
}

export default App;
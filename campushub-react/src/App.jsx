import Header from "./components/Header";
import EventCard from "./components/EventCard";
import "./App.css"

function App() {
  const university = "University of Prishtina";
  const numberOfEvents = 6;

  const getMessage = () => {
    return "Welcome to CampusHub!"
  }

  return (
    <>
      <Header />
      {/* <h1 className="heading">{getMessage()}</h1> */}
      <img src="./assets/hero.png" alt="Hero image" />
      <br />
      <p>{university}</p>
      <p>Number of events: {numberOfEvents}</p>
      <p>{10+5}</p>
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
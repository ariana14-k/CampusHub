import EventCard from "./components/EventCard";
import "./App.css";

function App() {
    return (
        <div>
            <h1>Upcoming Events</h1>

            <EventCard
                name="Web Development Workshop"
                date="15 October"
                description="Learn modern web development."
            />

            <EventCard
                name="Programming Club Meeting"
                date="18 October"
                description="Meet other programming enthusiasts."
            />

            <EventCard
                name="Career Day"
                date="22 October"
                description="Meet companies and explore career opportunities."
            />
        </div>
    );
}

export default App;

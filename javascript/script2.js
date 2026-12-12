script2.js

const events = [
    "Web Development Workshop",
    "Career Day",
    "Programming Club Meeting",
    "Club Meeting"
]

console.log(events[0])
console.log(events[1])
console.log(events[2])

console.log(events.length)

// events[1] = "Tech Conference";
// console.log(events)

events.push("Hackathon");
console.log("Push: ",events);

events.pop();
console.log("Pop: ", events);

console.log("Includes: ", events.includes("Web Development Workshop"))

const selectedEvents = events.slice(1,3)
console.log("Slice", selectedEvents, events)

const events2 = ["Workshop", "Career Day", "Hackathon"];

events2.splice(1,1)
console.log("Splice", events2)

events2.splice(1, 0, "Conference");
console.log("Splice add:", events2)

for (let i = 0; i<5; i++) {
    console.log(i);
}

for (let event = 0; event < events2.length; event++) {
    console.log("Events 2",event)
}

for (const event of events2) {
    console.log("For ... of: ", event)
}

let j = 0;

while (j< 4) {
    console.log(j);
    j++;
}

const programmingEvent = {
    name: "Web Development Workshop",
    location: "Room 104",
    participants: 25,
    registrationOpen: true
}

console.log(programmingEvent.name); // dot notation
console.log(programmingEvent["location"]); // bracket notation

programmingEvent.location = "Room 100"
console.log(programmingEvent.location)

const campusEvents = [
    {
        name: "Web Development Workshop",
        location: "Room 104",
        participants: 25,
        registrationOpen: true
    },
    {
        name: "Tech Conference",
        location: "Room 200",
        participants: 50,
        registrationOpen: false
    }
]

console.log(campusEvents[0].name);
console.log(campusEvents[1].location);

for (const event of campusEvents) {
    console.log("Event name: ", event.name);
    console.log("Event location: ", event.location)
}

const greet = function(name) {
    return "Hello " + name;
}

console.log(greet("Jane"));

const greet2 = (name) => {
    return "Hello " + name; 
}

console.log(greet2("Tim"));

const greet3 = (name) => "Hello " + name;

console.log(greet3("Tina"));

const eventNames = campusEvents.map(function(event) {
    return event.name;
})
// ose
const eNames = campusEvents.map((event) => {
    return event.name;
})

console.log("map: ", eventNames, eNames, campusEvents)

const popularEvents = campusEvents.filter(function(event) {
    return event.participants > 25;
})

const pEvents = campusEvents.filter((event) => {
    return event.participants > 25
})

console.log("Filter:", popularEvents, pEvents)

const selectedEvent = campusEvents.find(function(event) {
    return event.name === "Tech Conference";
})

const sEvent = campusEvents.find((event) => {
    return event.name === "Tech Conference";
}) 

console.log("Find: ",selectedEvent, sEvent)

// console.log(5 === "5")
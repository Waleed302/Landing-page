import React, { useState } from "react";
import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import EventList from "./component/EventList";
import { eventsData } from "../data";

function App() {
  const [search, setSearch] = useState("");

  const filteredEvents = eventsData.filter((event) =>
    event.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Navbar />
      <Hero search={search} setSearch={setSearch} />
      <EventList events={filteredEvents} />
    </>
  );
}

export default App;

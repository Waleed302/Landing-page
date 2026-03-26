import React from "react";
import EventCard from "./EventCard";

function EventList({ events }) {
  return (
    <section className="container py-5">
      <h2 className="mb-4">Featured Events</h2>
      <div className="row">
        {events.length > 0 ? (
          events.map((event) => <EventCard key={event.id} event={event} />)
        ) : (
          <p>No events found.</p>
        )}
      </div>
    </section>
  );
}

export default EventList;

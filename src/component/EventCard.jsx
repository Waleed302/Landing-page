import React from "react";

function EventCard({ event }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">{event.name}</h5>
          <p>
            <strong>Date:</strong> {event.date}
          </p>
          <p>
            <strong>Location:</strong> {event.location}
          </p>
          <p>{event.description}</p>
          <button className="btn btn-primary">Register</button>
        </div>
      </div>
    </div>
  );
}

export default EventCard;

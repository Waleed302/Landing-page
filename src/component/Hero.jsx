import React from "react";

function Hero({ search, setSearch }) {
  return (
    <section className="bg-light text-center py-5">
      <div className="container">
        <h1>Discover Events Near You</h1>
        <p className="text-muted">Find exciting events happening around you</p>

        <input
          type="text"
          className="form-control w-50 mx-auto mt-3"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </section>
  );
}

export default Hero;

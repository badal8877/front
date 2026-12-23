import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./stories.css";

import { storiesData } from "../Stories/StoriesDetails/storiesData";

function Stories() {
  const [visibleStories, setVisibleStories] = useState(6);

  const handleLoadMore = () => {
    setVisibleStories(storiesData.length);
  };

  return (
    <section className="stories-section">
      <h1 className="stories-heading">Stories</h1>

      <div className="stories-grid">
        {storiesData.slice(0, visibleStories).map((story) => (
          <Link
            to={`/stories/${story.slug}`}
            key={story.id}
            className="story-card"
          >
            <div className="story-image-container">
              <img
                src={story.image}
                alt={story.title}
                className="story-image"
                loading="lazy"
              />
            </div>

            <div className="story-details">
              <p className="story-category">{story.category}</p>

              <h2 className="story-title">{story.title}</h2>

              <p className="story-description">
                {story.description}
              </p>

              <p className="story-date">{story.date}</p>
            </div>
          </Link>
        ))}
      </div>

      {visibleStories < storiesData.length && (
        <div className="load-more-container">
          <button
            type="button"
            className="load-more-button"
            onClick={handleLoadMore}
          >
            Load More
          </button>
        </div>
      )}
    </section>
  );
}

export default Stories;

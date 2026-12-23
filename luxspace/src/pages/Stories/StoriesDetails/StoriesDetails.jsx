
import React from "react";
import { Link, useParams } from "react-router-dom";

import { storiesData } from "./storiesData";
import "./StoriesDetails.css";

function StoryDetails() {
  const { slug } = useParams();

  // Find selected story
  const story = storiesData.find(
    (item) => item.slug === slug
  );

  if (!story) {
    return (
      <section className="story-not-found">
        <h1>Story Not Found</h1>
        <Link to="/stories">Back to Stories</Link>
      </section>
    );
  }

  // Get related stories (exclude current story)
  const relatedStories = storiesData
    .filter((item) => item.id !== story.id)
    .slice(0, 3);

  return (
    <section className="story-detail-section">

      {/* Story Heading */}
      <div className="story-detail-header">

        <p className="story-detail-category">
          {story.category}
        </p>

        <h1 className="story-detail-title">
          {story.title}
        </h1>

        <h2 className="story-detail-description">
          {story.description}
        </h2>

        <p className="story-detail-date">
          {story.date}
        </p>

      </div>

      {/* Main Story Image */}
      <div className="story-detail-image">
        <img
          src={story.image}
          alt={story.title}
        />
      </div>

      {/* Complete Story Content */}
      <div className="story-detail-content">

        {story.content
          ?.trim()
          .split("\n\n")
          .filter(Boolean)
          .map((paragraph, index) => (
            <p key={index}>
              {paragraph.trim()}
            </p>
          ))}

      </div>

      {/* Related Stories */}
      {relatedStories.length > 0 && (
        <div className="related-stories-section">

          <h2>Related Stories</h2>

          <div className="related-stories-grid">

            {relatedStories.map((relatedStory) => (
              <Link
                to={`/stories/${relatedStory.slug}`}
                className="related-story-card"
                key={relatedStory.id}
              >
                <div className="related-story-image">
                  <img
                    src={relatedStory.image}
                    alt={relatedStory.title}
                    loading="lazy"
                  />
                </div>

                <div className="related-story-info">

                  <p className="related-story-category">
                    {relatedStory.category}
                  </p>

                  <h3>{relatedStory.title}</h3>

                  <p className="related-story-date">
                    {relatedStory.date}
                  </p>

                </div>
              </Link>
            ))}

          </div>
        </div>
      )}

      {/* Back to Stories */}
      <div className="story-back-link">
        <Link to="/stories">
          ← Back to Stories
        </Link>
      </div>

    </section>
  );
}

export default StoryDetails;

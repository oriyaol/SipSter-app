import { useState, useEffect, useMemo } from 'react';
import { GlobalStyle } from './styles/GlobalStyles';
import { CafeCard } from './components/CafeCard';
import { TagFilter } from './components/TagFilter';
import { ReviewForm } from './components/ReviewForm';
import { mockCafes } from './mock/cafes';
import localforage from 'localforage';
import { log } from "./lib/logger";
import { sortCafes } from "./lib/sort";
import type { SortBy } from "./lib/sort";
import type { Review } from "./types/models";

log("info", "app_started");

function App() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [reviews, setReviews] = useState<Record<string, Review[]>>({});
  const [sortBy, setSortBy] = useState<SortBy>("rating");

  // Load reviews on first render
  useEffect(() => {
    localforage.getItem('reviews').then((saved) => {
      if (saved) setReviews(saved as typeof reviews);
    });
  }, []);

  // Persist reviews
  useEffect(() => {
    localforage.setItem('reviews', reviews);
  }, [reviews]);

  const handleToggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleReviewSubmit = (
    cafeName: string,
    review: Pick<Review, "name" | "rating" | "comment">
  ) => {
    const newReview: Review = { ...review, timestamp: new Date().toISOString() };
    setReviews((prev) => ({
      ...prev,
      [cafeName]: [...(prev[cafeName] || []), newReview],
    }));
  };

  const handleDeleteReview = (cafeName: string, index: number) => {
    setReviews((prev) => ({
      ...prev,
      [cafeName]: prev[cafeName].filter((_, i) => i !== index),
    }));
  };

  const allTags = Array.from(new Set(mockCafes.flatMap((c) => c.tags)));

  const filteredCafes =
    selectedTags.length === 0
      ? mockCafes
      : mockCafes.filter((c) => selectedTags.every((t) => c.tags.includes(t)));

  // מיון אחרי הסינון
  const sortedCafes = useMemo(
    () => sortCafes(filteredCafes, sortBy),
    [filteredCafes, sortBy]
  );

  return (
    <>
      <GlobalStyle />
      <h1>Welcome to Sipster</h1>

      <TagFilter
        tags={allTags}
        selectedTags={selectedTags}
        onToggle={handleToggleTag}
      />

      {/* תפריט מיון */}
      <div style={{ margin: "1rem 0" }}>
        <label>
          Sort by:{" "}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
          >
            <option value="rating">Rating (High → Low)</option>
            <option value="name">Name (A → Z)</option>
          </select>
        </label>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
          flexDirection: 'column',
        }}
      >
        {sortedCafes.map((cafe, index) => (
          <div key={index}>
            <CafeCard cafe={cafe} reviews={reviews[cafe.name] || []} />

            <ReviewForm
              onSubmit={(data) => handleReviewSubmit(cafe.name, data)}
            />

            {/* Reviews List */}
            {reviews[cafe.name]?.map((review, idx) => (
              <div
                key={idx}
                style={{
                  padding: '0.5rem',
                  borderBottom: '1px solid #ccc',
                  marginTop: '0.5rem',
                }}
              >
                <strong>
                  {review.name || 'Anonymous'} —{' '}
                  {new Date(review.timestamp).toLocaleString()}
                </strong>
                <p>
                  {'★'.repeat(review.rating)}
                  {'☆'.repeat(5 - review.rating)}
                </p>
                <p>{review.comment}</p>
                <button onClick={() => handleDeleteReview(cafe.name, idx)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export default App;

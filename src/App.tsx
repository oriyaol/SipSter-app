import { useState, useEffect } from 'react';
import { GlobalStyle } from './styles/GlobalStyles';
import { CafeCard } from './components/CafeCard';
import { TagFilter } from './components/TagFilter';
import { ReviewForm } from './components/ReviewForm';
import { mockCafes } from './mock/cafes';
import localforage from 'localforage';
import { log } from "./lib/logger";
log("info", "app_started");

type Cafe = {
  name: string;
  city: string;
  tags: string[];
  rating: number;
};

type Review = {
  name: string;
  rating: number;
  comment: string;
  timestamp: string;
};

function App() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [reviews, setReviews] = useState<Record<string, Review[]>>({});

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
    review: { name: string; rating: number; comment: string }
  ) => {
    const newReview = { ...review, timestamp: new Date().toISOString() };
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

  return (
    <>
      <GlobalStyle />
      <h1>Welcome to Sipster</h1>

      <TagFilter
        tags={allTags}
        selectedTags={selectedTags}
        onToggle={handleToggleTag}
      />

      <div
        style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
          flexDirection: 'column',
        }}
      >
        {filteredCafes.map((cafe, index) => (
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

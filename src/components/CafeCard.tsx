import styled from 'styled-components';

// Type definitions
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

type Props = {
  cafe: Cafe;
  reviews?: Review[]; // optional
};

// Styled components
const Card = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  max-width: 300px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 1.2rem;
`;

const City = styled.p`
  color: #777;
  margin: 0.25rem 0;
`;

const Tags = styled.div`
  margin-top: 0.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const Tag = styled.span`
  background: #e0f7fa;
  color: #00796b;
  padding: 0.25rem 0.5rem;
  border-radius: 8px;
  font-size: 0.75rem;
`;

const Rating = styled.div`
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: #fbc02d;
`;

// Main component
export const CafeCard = ({ cafe, reviews }: Props) => {
  return (
    <Card>
      <Title>{cafe.name}</Title>
      <City>{cafe.city}</City>
      <Tags>
        {cafe.tags.map((tag: string, idx: number) => (
          <Tag key={idx}>{tag}</Tag>
        ))}
      </Tags>
      <Rating>{'★'.repeat(cafe.rating)}{'☆'.repeat(5 - cafe.rating)}</Rating>

      {reviews && reviews.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <h4 style={{ marginBottom: '0.5rem' }}>Reviews:</h4>
          {reviews.map((review, index) => (
            <div key={index} style={{ marginBottom: '0.8rem' }}>
              <strong>{review.name || 'Anonymous'}</strong> –{' '}
              <em>{new Date(review.timestamp).toLocaleString()}</em>
              <p style={{ margin: '0.25rem 0' }}>
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </p>
              <p style={{ margin: 0 }}>{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

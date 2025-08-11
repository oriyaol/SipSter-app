import { useForm } from 'react-hook-form';
import styled from 'styled-components';
import { useState } from 'react';

type ReviewData = {
  name: string;
  rating: number;
  comment: string;
};


type Props = {
  onSubmit: (data: ReviewData) => void;
};

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
  max-width: 400px;
`;

const TextArea = styled.textarea`
  resize: vertical;
  padding: 0.6rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

const SubmitButton = styled.button`
  background-color: #00796b;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;

  &:hover {
    background-color: #005e54;
  }
`;

const StarRow = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const Star = styled.span<{ selected: boolean }>`
  font-size: 1.5rem;
  cursor: pointer;
  color: ${({ selected }) => (selected ? '#fbc02d' : '#ccc')};
`;

export const ReviewForm = ({ onSubmit }: Props) => {
  const { register, handleSubmit, setValue, watch } = useForm<ReviewData>();
  const [hovered, setHovered] = useState<number | null>(null);

  const rating = watch('rating') || 0;

  const onStarClick = (value: number) => {
    setValue('rating', value);
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <label>Your Name:</label>
      <input
        {...register('name')}
        placeholder="e.g. Alex"
        style={{
          padding: '0.6rem',
          fontSize: '1rem',
          border: '1px solid #ccc',
          borderRadius: '8px'
        }}
      />
      <label>Rating:</label>
      <StarRow>
        {[1, 2, 3, 4, 5].map((val) => (
          <Star
            key={val}
            selected={hovered !== null ? val <= hovered : val <= rating}
            onMouseEnter={() => setHovered(val)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onStarClick(val)}
          >
            ★
          </Star>
        ))}
      </StarRow>

      <label>Comment:</label>
      <TextArea {...register('comment')} rows={4} placeholder="Write your review..." />

      <SubmitButton type="submit">Submit Review</SubmitButton>
    </Form>
  );
};

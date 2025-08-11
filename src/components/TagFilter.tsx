import styled from 'styled-components';

type TagFilterProps = {
    tags: string[];
    selectedTags: string[];
    onToggle: (tag: string) => void;
};

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;
`;

const TagButton = styled.button<{ selected: boolean }>`
  background: ${({ selected }) => (selected ? '#00796b' : '#e0f7fa')};
  color: ${({ selected }) => (selected ? 'white' : '#00796b')};
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 16px;
  font-size: 0.8rem;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: ${({ selected }) => (selected ? '#00695c' : '#b2ebf2')};
  }
`;

export const TagFilter = ({ tags, selectedTags, onToggle }: TagFilterProps) => {
    return (
        <TagList>
            {tags.map((tag) => (
                <TagButton
                    key={tag}
                    selected={selectedTags.includes(tag)}
                    onClick={() => onToggle(tag)}
                >
                    {tag}
                </TagButton>
            ))}
        </TagList>
    );
};

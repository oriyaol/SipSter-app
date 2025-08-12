// src/types/components.ts
export type TagFilterProps = {
    tags: string[];
    selectedTags: string[];
    onToggle: (tag: string) => void;
};

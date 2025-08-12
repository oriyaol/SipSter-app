// src/types/models.ts

/**
 * מייצג בית קפה עם פרטים כלליים
 */
export type Cafe = {
    name: string;       // שם בית הקפה
    city: string;       // עיר
    tags: string[];     // רשימת תגים (למשל: WiFi, Pet-friendly)
    rating: number;     // דירוג ממוצע (1-5)
};

/**
 * מייצג ביקורת על בית קפה
 */
export type Review = {
    name: string;       // שם המגיב
    rating: number;     // דירוג הביקורת (1-5)
    comment: string;    // תוכן הביקורת
    timestamp: string;  // תאריך ושעה בפורמט ISO
};

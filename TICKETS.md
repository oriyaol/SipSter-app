from pathlib import Path

tickets_md = """
# 🗂️ Sipster — Feature Backlog

This document outlines the main user stories and implementation subtasks for the Sipster app. Each story can be worked on as a feature branch and tracked as a GitHub issue.

---

## ✅ US-01: Browse Cafes by City
**As a user, I want to browse cafes by city so I can find local specialty coffee spots.**

### Tasks
- [ ] Create `CafeCard` component
- [ ] Fetch and display a list of cafes
- [ ] Create city-based cafe data structure
- [ ] Render cafes in a responsive grid

---

## ✅ US-02: Filter Cafes by Tags
**As a user, I want to filter cafes by tags (e.g. "WiFi", "Pet-friendly", "Outdoors") to find what I need.**

### Tasks
- [ ] Create `TagFilter` component
- [ ] Add tag metadata to cafes
- [ ] Implement filter logic based on selected tags
- [ ] Show active filters and clear button

---

## ✅ US-03: View Reviews and Ratings
**As a user, I want to view reviews and ratings so I can decide where to go.**

### Tasks
- [ ] Add review data to each cafe
- [ ] Render rating stars on `CafeCard`
- [ ] Show reviews in a modal or expandable section

---

## ✅ US-04: Submit a Review
**As a user, I want to submit a review to share my experience.**

### Tasks
- [ ] Create `ReviewForm` component
- [ ] Add form validation and rating input
- [ ] Save review data (in-memory or localStorage for now)
- [ ] Attach review to selected cafe

---

## ✅ US-05: Responsive Mobile-Friendly UI
**As a user, I want to see a mobile-friendly UI so I can use Sipster on the go.**

### Tasks
- [ ] Add media queries and flex/grid layout rules
- [ ] Test layout on narrow screen widths
- [ ] Optimize tap targets and spacing

---

## 🧪 Future Enhancements (Stretch)
- [ ] Add user login via Firebase/Auth0
- [ ] Save favorite cafes
- [ ] Use Google Maps API for location-aware listings

---

This backlog is designed to showcase UX, architecture, testing, and clean code practices in Sipster.
"""

output_path = Path("/mnt/data/TICKETS.md")
output_path.write_text(tickets_md.strip())

output_path.name

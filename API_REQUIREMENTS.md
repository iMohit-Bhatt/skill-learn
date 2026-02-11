# SkillLearn API Requirements

Complete list of APIs needed to replace the current static JSON data and mock authentication with a real backend.

---

## 1. Authentication

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `POST` | `/api/auth/login` | Login with email, password, userType | `/login` |
| `POST` | `/api/auth/register` | Register with name, email, password, userType | `/register` |
| `POST` | `/api/auth/logout` | Invalidate session/token | Header dropdown |
| `GET` | `/api/auth/me` | Get current authenticated user (replaces localStorage hydration) | Root layout, all protected pages |
| `POST` | `/api/auth/forgot-password` | Send password reset email | `/forgot-password` (stub) |
| `POST` | `/api/auth/google` | OAuth login via Google | `/login`, `/register` (disabled) |
| `POST` | `/api/auth/facebook` | OAuth login via Facebook | `/login`, `/register` (disabled) |

---

## 2. Courses

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `GET` | `/api/courses` | List courses with filters: `?search=`, `?category=`, `?level=`, `?priceMin=`, `?priceMax=`, `?rating=`, `?sort=popular\|newest\|price-low\|price-high\|rating`, `?page=`, `?limit=` | `/courses`, Home page |
| `GET` | `/api/courses/featured` | Get featured courses (subset) | Home page (featured section) |
| `GET` | `/api/courses/:slug` | Get single course detail (includes curriculum, whatYouLearn, reviews) | `/courses/[slug]` |
| `GET` | `/api/courses/:slug/related` | Get related courses by same category | `/courses/[slug]` sidebar |
| `GET` | `/api/courses/:slug/reviews` | Get paginated reviews for a course | `/courses/[slug]` reviews section |
| `POST` | `/api/courses/:slug/reviews` | Submit a review (rating, comment) | `/courses/[slug]` ("Be the first to review") |
| `POST` | `/api/courses/:slug/reviews/:id/helpful` | Mark a review as helpful | `/courses/[slug]` review "Helpful" button |
| `POST` | `/api/courses/:slug/enroll` | Enroll current user in a course | `/courses/[slug]` "Enroll Now" button |
| `POST` | `/api/courses/:slug/wishlist` | Add/remove course from wishlist | `/courses/[slug]` "Add to Wishlist" button |

---

## 3. Categories

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `GET` | `/api/categories` | List all categories with course counts | Home page, `/courses` filter sidebar |

---

## 4. Instructors

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `GET` | `/api/instructors` | List instructors with filters: `?search=`, `?expertise=`, `?sort=rating\|students\|courses` | `/instructors` |
| `GET` | `/api/instructors/stats` | Aggregated stats (total instructors, total students taught, total courses, avg rating) | `/instructors` stats banner |
| `GET` | `/api/instructors/:slug` | Get single instructor profile | `/instructors/[slug]` |
| `GET` | `/api/instructors/:slug/courses` | Get courses by this instructor | `/instructors/[slug]` courses section |
| `GET` | `/api/instructors/:slug/live-classes` | Get live classes by this instructor | `/instructors/[slug]` live classes section |
| `GET` | `/api/instructors/:slug/reviews` | Get student reviews for this instructor | `/instructors/[slug]` reviews section (stub) |
| `POST` | `/api/instructors/:slug/follow` | Follow/unfollow an instructor | `/instructors/[slug]` "Follow Updates" button |
| `POST` | `/api/instructors/:slug/message` | Send message to instructor | `/instructors/[slug]` "Message Instructor" button |

---

## 5. Live Classes

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `GET` | `/api/live-classes` | List live classes with filters: `?search=`, `?category=`, `?status=Live\|Upcoming\|Recorded` | `/live-classes`, Home page |
| `GET` | `/api/live-classes/:slug` | Get single live class detail | Dashboard "Join Class" link |
| `POST` | `/api/live-classes/:slug/register` | Register/RSVP for a live class | LiveClassCard "Register" / "Join" button |

---

## 6. Dashboard (authenticated)

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `GET` | `/api/dashboard/stats` | Get user stats: enrolled count, completed count, certificates count, total learning time | `/dashboard` |
| `GET` | `/api/dashboard/enrolled-courses` | Get user's enrolled courses with progress: `?search=`, `?status=all\|in-progress\|completed\|not-started` | `/dashboard` (continue learning), `/dashboard/my-courses` |
| `GET` | `/api/dashboard/recent-activity` | Get user's recent activity feed (lesson completions, enrollments, certificates earned) | `/dashboard` activity section |
| `GET` | `/api/dashboard/recommendations` | Get recommended courses for the user | `/dashboard` sidebar "Recommended for You" |
| `GET` | `/api/dashboard/learning-goals` | Get user's weekly learning goals and progress | `/dashboard` sidebar "Learning Goals" |
| `PUT` | `/api/dashboard/learning-goals` | Update learning goal targets | `/dashboard` sidebar |

---

## 7. Course Progress (authenticated)

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `GET` | `/api/progress/:courseId` | Get progress for a specific course (completedLessons, percentage, timeSpent, lastAccessedLesson) | `/dashboard`, `/dashboard/my-courses` |
| `PUT` | `/api/progress/:courseId/lesson/:lessonId` | Mark lesson as completed / update progress | Course player (future) |
| `PUT` | `/api/progress/:courseId/time` | Update time spent on a course | Course player (future) |

---

## 8. Certificates (authenticated)

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `GET` | `/api/certificates` | List user's earned certificates | `/dashboard/certificates` (stub), `/dashboard` stats |
| `GET` | `/api/certificates/:id` | Get single certificate detail/download URL | Certificate view |

---

## 9. User Profile (authenticated)

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `GET` | `/api/user/profile` | Get full user profile | `/dashboard/profile` (stub), Header avatar |
| `PUT` | `/api/user/profile` | Update user profile (name, avatar, etc.) | `/dashboard/profile` (stub) |
| `PUT` | `/api/user/password` | Change password | `/dashboard/settings` (stub) |
| `GET` | `/api/user/wishlist` | Get user's wishlisted courses | Wishlist page (future) |

---

## 10. Search (global)

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `GET` | `/api/search` | Global search across courses, instructors, live classes: `?q=`, `?type=courses\|instructors\|live-classes` | Header search bar, Home hero search |

---

## 11. Platform Stats (public)

| Method | Endpoint | Description | Used On |
|--------|----------|-------------|---------|
| `GET` | `/api/stats` | Platform-wide stats (active students, video courses count, avg rating, completion rate) | Home page hero stats |
| `GET` | `/api/testimonials` | Get student testimonials | Home page testimonials section |

---

## Summary

| Area | Count |
|------|-------|
| Auth | 7 |
| Courses | 9 |
| Categories | 1 |
| Instructors | 8 |
| Live Classes | 3 |
| Dashboard | 6 |
| Course Progress | 3 |
| Certificates | 2 |
| User Profile | 4 |
| Search | 1 |
| Platform Stats | 2 |
| **Total** | **46** |

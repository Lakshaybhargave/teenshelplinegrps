# DISHA Connect — Production-Ready Backend

A complete Supabase-powered backend for the DISHA mental health platform, integrating seamlessly with the existing TanStack Start frontend.

## 📁 Project Structure

```
disha-connect/
├── src/
│   ├── actions/          # Server actions (client + server)
│   ├── hooks/            # React Query hooks + realtime
│   ├── lib/supabase/     # Supabase clients (browser + server)
│   ├── routes/
│   │   └── api/          # REST endpoints (TanStack Start)
│   ├── types/            # Database types (generated)
│   └── components/       # Existing UI components (untouched)
├── supabase/
│   ├── migrations/
│   │   ├── 001_initial_schema.sql    # Complete schema
│   │   └── 002_rls_policies.sql      # Row Level Security
│   ├── functions/        # Edge Functions
│   │   ├── crisis-alert/
│   │   ├── send-notification/
│   │   ├── appointment-reminder/
│   │   └── daily-mood-check/
│   └── seed.sql          # Development seed data
├── vercel.json           # Vercel deployment config
└── .env.example          # Environment variables template
```

## 🚀 Quick Start

### 1. Create Supabase Project

```bash
# 1. Go to https://supabase.com/dashboard
# 2. Create new project
# 3. Note your Project URL and Anon Key
```

### 2. Configure Environment

```bash
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
```

### 3. Run Migrations

```bash
# Install Supabase CLI
npm i -g supabase

# Link to your project
supabase link --project-ref YOUR_PROJECT_REF

# Push migrations
supabase db push

# Generate types
npm run db:types
```

### 4. Seed Development Data

```bash
# In Supabase SQL Editor, run supabase/seed.sql
# Or via CLI:
supabase db reset --linked
```

### 5. Start Development

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`

## 🗄️ Database Schema

### Core Tables (25+)

| Table                | Purpose                                               |
| -------------------- | ----------------------------------------------------- |
| `profiles`           | Extended user info (roles, anonymity, preferences)    |
| `students`           | Teen-specific settings, crisis contacts, parent links |
| `volunteers`         | Peer listeners, facilitators, writers, ambassadors    |
| `counsellors`        | Licensed therapists with verification, availability   |
| `appointments`       | Booking system with video/chat/voice modes            |
| `availability`       | Recurring/one-off counsellor schedules                |
| `chat_rooms`         | Direct, group, support rooms, counsellor sessions     |
| `messages`           | Real-time chat with reactions, files, system messages |
| `posts`              | Community feed with anonymous option, polls, media    |
| `comments`           | Threaded replies with anonymous option                |
| `reactions`          | Heart/support/relate/celebrate/hugs                   |
| `notifications`      | Multi-channel (in-app, push, email) with priority     |
| `resources`          | Articles, guides, videos with categories, SEO         |
| `events`             | Meditations, workshops, meetups with RSVP             |
| `journal_entries`    | Mood tracking with prompts, streaks, sharing          |
| `emergency_contacts` | Country-specific crisis helplines                     |
| `helpline_requests`  | Crisis chat/call/SMS queue with severity triage       |
| `crisis_events`      | AI/auto-detected safety alerts for counsellors        |
| `schools`            | Partner schools with counsellor assignments           |
| `marketplace_items`  | Curated wellness goods (journals, tea, art kits)      |
| `marketplace_orders` | Order management with payments                        |

### Key Enums

```sql
user_role: student | volunteer | counsellor | admin
session_status: scheduled | confirmed | in_progress | completed | cancelled | no_show | rescheduled
volunteer_role: peer_listener | workshop_facilitator | writer_translator | campus_ambassador
crisis_level: low | medium | high | critical
event_type: meditation | workshop | meetup | school_program | parent_circle | volunteer_training | open_mic
```

## 🔐 Row Level Security (RLS)

All tables have comprehensive policies:

- **Profiles**: Users see/edit own; admins see all; verified counsellors discoverable
- **Appointments**: Students/counsellors see own; admins see all
- **Chat**: Participants only; moderators manage
- **Posts/Comments**: Approved content visible; authors moderate; RLS on room membership
- **Journal**: Private by default; optional counsellor sharing
- **Resources/Events**: Published + public visible
- **Crisis/Helpline**: Counsellors/admins only
- **Admin Logs**: Admin-only

Helper functions: `current_profile_id()`, `current_user_role()`, `is_admin()`, `is_counsellor()`, `is_student()`, `is_volunteer()`

## 🛠️ Server Actions (`src/actions/index.ts`)

### Auth & Profile

- `getCurrentUser()` / `getCurrentProfile()`
- `updateProfile()`, `completeOnboarding()`

### Appointments

- `bookAppointment()`, `getMyAppointments()`
- `updateAppointmentStatus()`, `cancelAppointment()`

### Counsellors

- `searchCounsellors(filters)` with city, language, specialization, rate, rating
- `getCounsellorAvailability(counsellorId, date)`

### Community

- `createPost()`, `getCommunityFeed(roomTag)`
- `likePost()`, `createComment()`

### Chat

- `createChatRoom()`, `sendMessage()`, `getMessages()`
- `markMessagesAsRead()`

### Journal & Mood

- `createJournalEntry()`, `getJournalEntries()`
- `getMoodStats()` with streak calculation

### Resources & Events

- `getResources(categoryId, featured)`
- `getEvents(filters)`, `registerForEvent()`

### Notifications

- `getNotifications(unreadOnly)`, `markNotificationRead()`, `markAllRead()`

### Search

- `globalSearch(query)` across posts, resources, counsellors, events

### Crisis

- `getEmergencyContacts(country)`, `createHelplineRequest()`

### File Upload

- `uploadFile(file, bucket, folder)`, `deleteFile()`

### Admin Analytics

- `getPlatformStats()` (users, sessions, posts, appointments)

## 🎣 React Hooks (`src/hooks/index.ts`)

### Queries

- `useCurrentUser()`, `useCurrentProfile()`, `useIsAdmin()`
- `useMyAppointments()`, `useSearchCounsellors()`, `useCounsellorAvailability()`
- `useCommunityFeed()`, `useCreatePost()`, `useLikePost()`, `useCreateComment()`
- `useMessages()`, `useSendMessage()`, `useMarkMessagesAsRead()`
- `useJournalEntries()`, `useCreateJournalEntry()`, `useMoodStats()`
- `useResources()`, `useEvents()`, `useRegisterForEvent()`
- `useNotifications()`, `useMarkNotificationRead()`, `useMarkAllNotificationsRead()`
- `useGlobalSearch()`, `useEmergencyContacts()`, `useCreateHelplineRequest()`
- `useUploadFile()`, `useDeleteFile()`, `usePlatformStats()`

### Infinite Scroll

- `useInfiniteCommunityFeed()`, `useInfiniteResources()`, `useInfiniteEvents()`

### Realtime

- `useRealtimeMessages(chatRoomId)`
- `useRealtimeNotifications()`
- `useRealtimeChatRooms()`

## 🌐 API Routes (`src/routes/api/`)

REST endpoints for external integrations:

| Endpoint                  | Methods           | Description            |
| ------------------------- | ----------------- | ---------------------- |
| `/api/appointments`       | GET, POST         | List/book appointments |
| `/api/counsellors`        | GET               | Search counsellors     |
| `/api/posts`              | GET, POST, DELETE | Community feed         |
| `/api/comments`           | GET, POST, DELETE | Threaded comments      |
| `/api/likes`              | GET, POST         | Reactions              |
| `/api/journal`            | GET, POST         | Journal entries        |
| `/api/resources`          | GET               | Resource library       |
| `/api/events`             | GET, POST         | Events & RSVP          |
| `/api/notifications`      | GET, PATCH        | Notifications          |
| `/api/crisis-events`      | GET, POST, PATCH  | Crisis management      |
| `/api/emergency-contacts` | GET               | Crisis helplines       |
| `/api/parent-links`       | GET, POST, PATCH  | Parent-teen linking    |
| `/api/schools`            | GET, POST         | School directory       |

## ⚡ Edge Functions (`supabase/functions/`)

| Function               | Trigger                          | Purpose                                       |
| ---------------------- | -------------------------------- | --------------------------------------------- |
| `crisis-alert`         | DB insert on `helpline_requests` | Notify counsellors for high/critical severity |
| `send-notification`    | HTTP POST                        | Create notification + realtime + push + email |
| `appointment-reminder` | Cron (15min)                     | 24h and 1h reminders via in-app/push/email    |
| `daily-mood-check`     | Cron (daily 8pm)                 | Mood logging reminders for enabled users      |

### Deploy Functions

```bash
supabase functions deploy crisis-alert
supabase functions deploy send-notification
supabase functions deploy appointment-reminder
supabase functions deploy daily-mood-check
```

## 🔒 Security

### Environment Variables (Never Commit)

```env
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...  # Server-only!
RESEND_API_KEY=re_...             # Email
FIREBASE_SERVER_KEY=...           # Push notifications
```

### Security Features

- ✅ RLS on all tables
- ✅ Server-side auth validation
- ✅ Input validation with Zod (recommended)
- ✅ Rate limiting via Supabase
- ✅ CSRF protection via SameSite cookies
- ✅ Secure headers in `vercel.json`
- ✅ Helpline quick-exit (crisis page)
- ✅ Anonymous posting with moderation

## 📦 Storage Buckets

Create in Supabase Dashboard:

| Bucket             | Public | MIME Types               | Use Case                      |
| ------------------ | ------ | ------------------------ | ----------------------------- |
| `avatars`          | ❌     | image/*                  | Profile pictures              |
| `resources`        | ❌     | image/*, application/pdf | Resource covers, PDFs         |
| `chat-files`       | ❌     | image/*, application/pdf | Chat attachments              |
| `marketplace`      | ❌     | image/*, application/pdf | Product images, digital goods |
| `resources-public` | ✅     | image/*, application/pdf | Public resource covers        |

## 🚀 Deployment

### Vercel (Recommended)

```bash
# 1. Connect GitHub repo to Vercel
# 2. Add environment variables in Vercel dashboard
# 3. Deploy

# Vercel handles:
# - TanStack Start SSR
# - API routes at /api/*
# - Edge functions for API routes
# - Cron jobs via vercel.json
```

### Environment Variables (Vercel Dashboard)

```
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
RESEND_API_KEY
FIREBASE_SERVER_KEY
```

### Supabase Production Checklist

- [ ] Enable RLS on all tables
- [ ] Configure Auth providers (Email, Google)
- [ ] Set up SMTP (Resend/SendGrid)
- [ ] Configure Storage buckets + CORS
- [ ] Enable Realtime for: messages, notifications, chat_rooms, posts
- [ ] Set up cron jobs (pg_cron or Vercel cron)
- [ ] Enable Point-in-Time Recovery
- [ ] Configure backup schedule

## 🧪 Testing

```bash
# Unit tests
npm run test

# Watch mode
npm run test -- --watch

# UI
npm run test:ui

# E2E
npm run test:e2e
```

### Test Structure

```
src/
├── actions/__tests__/
├── hooks/__tests__/
└── routes/api/__tests__/
```

## 📚 API Documentation

### Authentication

All API routes require authentication via Supabase session cookie.

### Response Format

```json
// Success
{ "data": {...} }

// Error
{ "error": "Human-readable message" }
```

### Pagination

```
?limit=20&offset=0
```

Returns `{ data: [...], count: 100 }` for list endpoints.

### Filtering

```
/api/counsellors?city=Delhi&language=Hindi&max_rate=1000&available_today=true
```

## 🔧 Development Workflow

### Adding a New Feature

1. **Schema**: Add migration in `supabase/migrations/`
2. **Types**: Run `npm run db:types`
3. **Actions**: Add to `src/actions/index.ts`
4. **Hooks**: Add to `src/hooks/index.ts`
5. **API** (if needed): Add route in `src/routes/api/`
6. **UI**: Connect existing components to hooks
7. **Test**: Unit + integration tests

### Code Style

- TypeScript strict mode
- Server Components by default
- Client Components only for interactivity
- Zod validation on all inputs
- Error boundaries on routes

## 📖 Key Integration Points

### Frontend → Backend

| Frontend Component | Backend Integration                                          |
| ------------------ | ------------------------------------------------------------ |
| Dashboard          | `useMyAppointments`, `useMoodStats`, `useJournalEntries`     |
| Counselors page    | `useSearchCounsellors`, `useCounsellorAvailability`          |
| Community          | `useCommunityFeed`, `useCreatePost`, `useLikePost`           |
| Chat               | `useMessages`, `useSendMessage`, `useRealtimeMessages`       |
| Journal            | `useJournalEntries`, `useCreateJournalEntry`, `useMoodStats` |
| Resources          | `useResources`, `useResourceCategories`                      |
| Events             | `useEvents`, `useRegisterForEvent`                           |
| Settings           | `useUpdateProfile`, `useNotifications`                       |
| Profile            | `useJournalEntries`, `useMoodStats`                          |
| Crisis             | `useEmergencyContacts`, `useCreateHelplineRequest`           |
| Admin              | `usePlatformStats`, crisis management APIs                   |

## 📝 License

MIT — Built for DISHA Wellness Foundation

## 🤝 Contributing

1. Fork → Branch → Commit → PR
2. Run `npm run lint` and `npm run test`
3. Update types if schema changes
4. Add tests for new actions/hooks

---

**Built with**: TanStack Start, Supabase, TypeScript, Tailwind CSS v4, Radix UI, TanStack Query, React Router

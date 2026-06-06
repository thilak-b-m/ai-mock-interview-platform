# TODO - Full Backend + MongoDB Bootstrap + Frontend Integration

## Step 1: MongoDB bootstrap + collections
- [ ] Add `backend/config/mongoBootstrap.js` to create required collections + indexes in a single DB `interview_ai`
- [ ] Add bootstrap status tracking
- [ ] Add bootstrap routes (`GET /api/bootstrap-status`, `POST /api/bootstrap` guarded)

## Step 2: Backend foundation
- [ ] Add `backend/middleware/auth.js` (JWT auth)
- [ ] Add `backend/services/geminiClient.js` (Gemini REST call returning strict JSON)

## Step 3: Backend models
- [ ] Add Mongoose models:
  - [ ] users
  - [ ] auth_tokens
  - [ ] password_reset_tokens
  - [ ] interviews
  - [ ] interview_sessions
  - [ ] coding_interactions
  - [ ] resume_analyses
  - [ ] analytics_reports

## Step 4: Backend API routes
- [ ] Implement API endpoints for:
  - [ ] Auth: signup/login/forgot-password/reset-password
  - [ ] Profile: GET/PUT /api/me
  - [ ] Interviews: create interview, post messages, end session, fetch results
  - [ ] Resume analysis: create analysis, fetch analysis
  - [ ] Analytics: fetch analytics + interview history
  - [ ] Coding interactions: submit + fetch results

## Step 5: Frontend API wiring
- [ ] Add `src/api/client.js` wrapper (fetch/axios)
- [ ] Update pages to replace mock logic with API calls:
  - [ ] Login/Signup/Forgot/Reset
  - [ ] Dashboard/Analytics
  - [ ] InterviewSetup/InterviewRoom/Results
  - [ ] CodingInterview
  - [ ] ResumeAnalysis
  - [ ] Profile

## Step 6: Env + run checks
- [ ] Create/update `.env.example` with:
  - [ ] MONGO_URI, MONGO_BOOTSTRAP flags
  - [ ] JWT_SECRET
  - [ ] GEMINI_API_KEY, GEMINI_MODEL
  - [ ] VITE_API_BASE_URL
- [ ] Boot Mongo bootstrap and validate collections
- [ ] Run backend + frontend and verify end-to-end flow

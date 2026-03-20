PS-CRM — Team Progress Tracker

Last updated: March 2026
Sprint: #1 — Foundation & Backend Setup

🏁 How to Run Locally 
for now just the frontend
cd ps-crm
npm install recharts framer-motion lucide-react date-fns axios react-hot-toast clsx
npm start

🗺 Project Overview
Building an AI-powered, multilingual, omnichannel Public Service CRM. Three service layers:
ServiceStackPortStatusps-crm (Dashboard)React 183000✅ Doneps-crm-backend (API)Node.js / Express5000🔄 In Progressps-crm-ai (AI Engine)Python / FastAPI8000🔜 Not Started

✅ Phase 1 — Frontend Dashboard (COMPLETE)
All 6 dashboard pages are built and running on localhost:3000.
Pages Built
PageRoute KeyStatusNotesOverview / Dashboarddashboard✅ DoneKPIs, trend charts, AI preview, sentimentGrievance Managementcomplaints✅ DoneTable with filters, AI detail side panelWard Health Mapward✅ DoneSVG grid with health scores + detail panelAnalytics & Trendsanalytics✅ DoneArea charts, bar charts, dept radar, sentimentAI Insightsai-insights✅ DoneFull insight feed with confidence metersDepartment Performancedepartments✅ DoneCards + radar + bar chart
Components Built

src/components/ui/index.jsx — Full component library (Badge, Card, KPICard, Button, Avatar, ScoreRing, SentimentDot, etc.)
src/components/layout/Sidebar.jsx — Collapsible dark sidebar with active state + notification badges
src/components/layout/Header.jsx — Sticky header with search, language switcher, notification center
src/context/AppContext.jsx — Global state management
src/data/mockData.js — Complete mock dataset (complaints, wards, AI insights, trends)
src/index.css — Full design system (CSS variables, fonts, spacing tokens)

Design System

Fonts: DM Serif Display + DM Sans + DM Mono (via Google Fonts)
Palette: Ink #0D1B2A, Canvas #F7F6F2, Blue #1A4B8C, Saffron #E8813A, Green #2A7A4B
6-level shadow system, border tokens, spacing scale, border radius tokens


🔄 Phase 2 — Backend API (IN PROGRESS)
Code is written. Needs to be set up locally and tested.
Files Written
FileStatusNotessrc/server.js✅ WrittenExpress + Socket.IO setupsrc/config/database.js✅ WrittenMongoose connectionsrc/models/Complaint.js✅ WrittenFull schema with AI, timeline, escalationsrc/models/User.js✅ WrittenRoles + JWT + bcryptsrc/models/Ward.js✅ WrittenHealth score, stats, recalculationsrc/middleware/auth.js✅ Writtenprotect, authorize, generateTokensrc/middleware/errorHandler.js✅ WrittenMongoose + JWT error formattingsrc/controllers/complaintController.js✅ WrittenFull CRUD + AI routingsrc/controllers/authController.js✅ WrittenRegister, login, FCMsrc/controllers/analyticsController.js✅ WrittenOverview, trends, dept perf, sentimentsrc/services/aiService.js✅ WrittenCalls Python AI + fallback classifiersrc/services/notificationService.js✅ WrittenWhatsApp Cloud API + Firebase pushsrc/routes/auth.js✅ WrittenPOST register, login; GET mesrc/routes/complaints.js✅ WrittenFull REST + file upload middlewaresrc/routes/allRoutes.js✅ Writtenanalytics, wards, AI, users, notifs, WhatsApp
What Still Needs To Be Done — Backend

 Create individual route files for analytics, wards, ai, users, notifications, whatsapp (extract from allRoutes.js)
 Set up .env file with real values (MONGO_URI, JWT_SECRET)
 Run npm install and test npm run dev
 Test all endpoints with Postman or Thunder Client
 Write scripts/seed.js — seed MongoDB with ward and complaint data
 Ward health score recalculation cron job
 Connect frontend API calls (replace mock data with real axios calls)

API Endpoints Available (once backend is running)
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

POST   /api/complaints              ← Submit complaint
GET    /api/complaints              ← List (officer+)
GET    /api/complaints/:id
PATCH  /api/complaints/:id
GET    /api/complaints/track/:id    ← Public tracking

GET    /api/analytics/overview
GET    /api/analytics/trends
GET    /api/analytics/department-performance
GET    /api/analytics/sentiment-trend

GET    /api/wards
GET    /api/wards/:wardId

GET    /api/ai/insights
POST   /api/ai/root-cause
POST   /api/ai/translate

GET    /api/whatsapp/webhook        ← Meta verification
POST   /api/whatsapp/webhook        ← Incoming messages

🔜 Phase 3 — AI Service (NOT STARTED)
Python/FastAPI service that the backend calls for intelligence processing.
What Needs to Be Built

 main.py — FastAPI app entry
 routers/analyze.py — POST /analyze endpoint
 routers/insights.py — GET /insights endpoint
 routers/rootcause.py — POST /root-cause endpoint
 routers/translate.py — POST /translate endpoint
 services/sentiment.py — Sentiment analysis (transformers / VADER)
 services/classifier.py — Category classification using LLM
 services/urgency.py — Urgency scoring model
 services/insights_engine.py — Pattern detection, predictions
 services/translator.py — Multilingual NLP (indic-trans / Google API)
 requirements.txt — All Python dependencies
 .env for AI service config

AI Endpoints Expected by Backend
POST   /analyze          { complaint_id, title, description, ward, channel, language }
GET    /insights         → list of AI-generated insights
POST   /root-cause       { complaint_ids: [...] }
POST   /translate        { text, target_language }

🔜 Phase 4 — Channel Integration (NOT STARTED)

 WhatsApp bot full flow (greeting, guided submission, tracking query)
 Firebase push notification setup
 Kiosk interface (simplified React view, touch-optimized)
 Mobile responsive citizen portal (separate page or app)


🔜 Phase 5 — Deployment (NOT STARTED)

 Vercel deployment for React dashboard
 Environment variables in Vercel dashboard
 Backend deployment (Railway / Render / Firebase Functions)
 MongoDB Atlas setup
 AI service deployment (Railway / Hugging Face Spaces / EC2)
 CORS configuration for production URLs
 WhatsApp webhook URL registration with Meta
 CI/CD pipeline (GitHub Actions)


🐛 Known Issues / Open Items
IssuePriorityAssignedNotesFrontend uses mock data, not real APIHigh—Need to wire axios calls once backend is liveIndividual route files need splitting from allRoutes.jsMedium—analytics.js, wards.js, ai.js, users.js, notifs.js, whatsapp.jsSeed script not yet writtenMedium—Need realistic ward + complaint data in MongoDBAI service not builtHigh—Backend has fallback classifier until Python service is liveWhatsApp webhook not testedMedium—Needs ngrok for local testing

👥 Team Task Board
TaskWhoDueStatusSet up backend locally + test endpoints——🔜Split allRoutes.js into individual files——🔜Write seed script for MongoDB——🔜Build Python AI service skeleton——🔜Wire frontend to backend API——🔜Deploy frontend to Vercel——🔜WhatsApp webhook local test with ngrok——🔜

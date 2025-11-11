# Velonepa Office Manager

A full-stack operational management system for fleet, contractors, finance, and performance analytics.  
Designed to streamline daily administrative workflows and provide insights through dashboards and data visualization.

## Features
- Secure user authentication with role-based access control
- Contractor, employee, and fleet management modules
- Financial file formatter + automated aggregation & filtering
- Daily remarks, logs tracking
- Visual dashboards (charts, trends, KPIs)
- Import & export (CSV / Excel format)
- Built with production-focused modular architecture

## Tech Stack
**Frontend:** Next.js + MUI  
**Backend:** NestJS (REST)  
**Database:** MongoDB  
**Auth:** JWT + Refresh Tokens  
**Deployment:** Vercel + Railway



## Running Locally
```bash
git clone <repo-url>
cd frontend
npm install && npm run dev

cd backend
npm install && npm run start:dev

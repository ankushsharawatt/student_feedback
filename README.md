# CampusVoice

[![Next.js](https://img.shields.io/badge/Next.js-14.x-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Status](https://img.shields.io/badge/Status-Demo%20Prototype-4B5563?style=for-the-badge)](https://github.com/)

## About this project

CampusVoice is a student feedback system prototype built to demonstrate how a modern academic feedback workflow could work in a university environment. The product is intentionally lightweight and self-contained, making it ideal for product walkthroughs, stakeholder demos, and frontend validation without needing an external backend or database.

The experience is shaped around three real personas:

- Students can submit anonymous course feedback and track which courses are still open for participation
- Teachers can review aggregated ratings and anonymized comments while keeping student identity private
- Admins can manage subjects, assign teachers, enroll students, and control the question set shown to learners

This project was designed to highlight the core user flows, validation logic, and role-based experience in a polished and demo-friendly interface.

## Overview

CampusVoice helps a university manage feedback in a simple but realistic flow:

- Students can view eligible courses and submit anonymous feedback
- Teachers can review aggregated ratings and anonymized comments only
- Admins can manage subjects, assign teachers, enroll students, and add or deactivate evaluation questions
- Demo data resets to a clean seeded state whenever needed

## Features

- Student dashboard with course selection and anonymous feedback forms
- Duplicate submission prevention for eligible courses
- Required rating validation with inline error messaging
- Teacher analytics dashboard with averages, response counts, and anonymous comments
- Admin console for subject management and teacher assignments
- Dynamic question builder for adding or deactivating evaluation questions
- Local persistence using browser `localStorage` for demo-only state

## Tech stack

- Next.js 14 (App Router)
- React + TypeScript
- Tailwind CSS
- Local demo data store in `lib/store.ts`
- No external backend required

## Screenshots

### Student experience

![Student dashboard](https://placehold.co/1280x720/0F172A/FFFFFF?text=CampusVoice+-+Student+Dashboard)

### Teacher insights

![Teacher dashboard](https://placehold.co/1280x720/1D4ED8/FFFFFF?text=Teacher+Analytics)

### Admin console

![Admin console](https://placehold.co/1280x720/0F766E/FFFFFF?text=Admin+Console)

## Getting started

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Deployment

### Vercel (recommended)

1. Push the project to GitHub
2. Import the repository into Vercel
3. Use the default Next.js project settings
4. Deploy without adding environment variables

This app does not require a backend or database, which makes Vercel a simple and effective deployment target for the prototype.

### Production build locally

```bash
npm install
npm run build
npm run start
```

Then open:

```text
http://localhost:3000
```

## Demo roles

Use the landing page or the role switcher in the header to explore each persona.

### Student
- View enrolled courses
- Submit anonymous feedback for eligible subjects
- See duplicate-submission blocking behavior
- Complete required rating fields before submission

### Teacher
- Review aggregate performance metrics
- View the total number of responses
- See anonymized student comments only
- Access a privacy-safe feedback dashboard

### Admin
- Add new subjects and assign teachers
- Enroll students into courses
- Add rating questions to the feedback form
- Activate or deactivate questions dynamically

## Project structure

```text
app/                 # Next.js app routes and entry page
components/          # Role-specific UI panels and shell layout
lib/                 # Auth state, store logic, and shared types
public/              # Static assets
package.json         # Scripts and dependencies
next.config.mjs      # Next.js config
tailwind.config.ts   # Tailwind configuration
```

## Demo workflow

1. Choose a role from the landing screen
2. Sign in as a student to submit course feedback
3. Switch to a teacher view to inspect aggregated results
4. Open the admin panel to manage assignments and question set
5. Use the reset control in the top navigation to restore the seeded demo data

## Validation checkpoints

These are built into the prototype and are useful for demo walkthroughs:

1. A student can submit feedback for an eligible course once; the second attempt is blocked.
2. Required ratings cannot be skipped; the form shows inline validation.
3. Teacher dashboards show only aggregated metrics and anonymous comments.
4. Admin can assign teachers and enroll students from the assignment section.
5. Admin can add a rating question and toggle it on or off for students.
6. Reset Demo Data restores the default seeded dataset.

## Notes

This project is intentionally a prototype focused on UX validation, role-based workflows, and stakeholder-friendly demo capabilities. It is best suited for:

- UI demos
- Product concept validation
- Frontend prototype presentations
- Internal stakeholder walkthroughs

## License

This project is provided as a demo/prototype for educational and evaluation purposes.

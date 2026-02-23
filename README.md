# KodbBank

A modern, full-stack banking web application featuring a stunning premium UI, built with Node.js, Express, and Supabase.

## Features
- **User Authentication:** Secure JWT-based registration and login with bcrypt hashing.
- **Dashboard:** Check account balance with a blurred privacy toggle and a celebratory confetti animation.
- **Modern UI:** Glassmorphism, animated gradient background, smooth page transitions, and subtle hover effects.
- **Database:** Supabase PostgreSQL integration for robust data management.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** Supabase (PostgreSQL)
- **Security:** bcrypt, jsonwebtoken (JWT validation via HTTP-only cookies)
- **Frontend:** HTML5, CSS3 (Vanilla), JavaScript (Vanilla)
- **Styling:** Custom modern CSS with variables and animations

## Prerequisites
- Node.js (v16+)
- A Supabase Project (with URL and Anon Key)

## Local Setup

1. **Clone or Download the Repository**
   Ensure you are in the project folder (`kodbank_vibe`).

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Database Configuration**
   - Head over to your [Supabase Dashboard](https://supabase.com/dashboard).
   - Create a new project.
   - Go to the **SQL Editor** and run the queries provided in `supabase_schema.sql` to create the `KodUser` and `UserToken` tables.
   - Go to Project Settings -> API, and copy the **Project URL** and **anon public key**.

4. **Environment Variables**
   - Copy `.env.example` and rename it to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Fill in your details:
     ```env
     PORT=3000
     SUPABASE_URL=your_supabase_project_url
     SUPABASE_KEY=your_supabase_anon_key
     JWT_SECRET=your_super_secret_jwt_key_here
     ```

5. **Run the Application**
   ```bash
   node index.js
   ```
   The application will be accessible at `http://localhost:3000`.

## Vercel Deployment

Deploying the Express app securely with its static frontend to Vercel:

1. **Push to GitHub**
   Initialize a git repository and push your code to GitHub.

2. **Import to Vercel**
   - Log in to your Vercel account.
   - Click **Add New...** > **Project** and import your GitHub repository.

3. **Configure Settings**
   - Vercel will automatically detect `vercel.json` and Node.js setup.
   - Expand **Environment Variables** and add:
     - `SUPABASE_URL`
     - `SUPABASE_KEY`
     - `JWT_SECRET`
   - Leave `PORT` out (Vercel manages hosting ports dynamically).

4. **Deploy**
   - Hit **Deploy**. Your modern KodbBank application will quickly be live!

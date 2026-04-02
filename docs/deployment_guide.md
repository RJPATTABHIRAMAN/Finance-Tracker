# 🚀 Deployment Guide: Personal Finance Tracker

This project is fully ready to be deployed to production. It consists of three components: your MySQL database, the Spring Boot Backend API, and the React + Vite Frontend.

---

## 1️⃣ Set up the Database (MySQL)

You must host your MySQL database in the cloud because your local `localhost:3306` cannot be accessed by cloud providers.
Recommended free options for MySQL: **Aiven** (Free tier) or **Railway**.

1. Create a managed MySQL database on your chosen platform.
2. Note down the following connection details:
   - **Host** (e.g., `mysql-1234.aivencloud.com`)
   - **Port** (usually `25060` or `3306`)
   - **Username**
   - **Password**
3. You do not need to manually create the `finance_tracker` schema if you allow the backend to create it, or you may create it from your DB provider's console.

---

## 2️⃣ Deploy the Backend (Render.com)

The project includes a `render.yaml` and `Dockerfile` in the root and `backend` directory, making it natively compatible with Render's Infrastructure as Code.

1. Create a free account at [Render.com](https://render.com).
2. Go to the dashboard and ensure you have linked your GitHub account.
3. Click **New +** -> **Blueprint**.
4. Select the repository containing your Personal Finance Tracker.
5. Render will automatically detect the `render.yaml` configured for this project.
6. A form will appear asking for the environment variables defined in the `render.yaml`:
   - `DB_HOST`: Your cloud database host.
   - `DB_PORT`: Your cloud database port.
   - `DB_USERNAME`: Your DB user.
   - `DB_PASSWORD`: Your DB password.
   - `CORS_ALLOWED_ORIGINS`: Set this to `*` temporarily. We will update this later.
7. Click **Apply**.
8. Once the API is deployed, copy the Render URL (e.g., `https://finance-tracker-api.onrender.com`).

---

## 3️⃣ Deploy the Frontend (Vercel)

Vercel is the recommended host for React + Vite single-page applications.

1. Create a free account at [Vercel.com](https://vercel.com) and link your GitHub.
2. Go to the dashboard and click **Add New...** -> **Project**.
3. Import your GitHub repository.
4. **Important Configurations**:
   - **Framework Preset**: Vercel should auto-detect **Vite**.
   - **Root Directory**: Click "Edit" and choose `frontend`.
5. Expand the **Environment Variables** section and add:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://finance-tracker-api.onrender.com/api` *(Replace with your actual Render API URL)*.
6. Click **Deploy**.
7. Once finished, copy the provided Vercel domain (e.g., `https://finance-tracker.vercel.app`).

---

## 4️⃣ Finalizing Configuration (CORS)

To ensure security, your deployed API should only accept requests from your Vercel frontend.

1. Go back to your [Render Dashboard](https://render.com).
2. Select your `finance-tracker-api` service.
3. Go to the **Environment** tab.
4. Edit the `CORS_ALLOWED_ORIGINS` variable and set it to your frontend URL:
   - Example: `https://finance-tracker.vercel.app`
   - > [!WARNING]
     > Do **NOT** include a trailing slash `/` at the end of the URL.
5. Save changes. Render will automatically redeploy the backend with the new environment variables.

---

## 🎉 You're Live!
Your full-stack application is now deployed. You can visit your Vercel URL to start using the Personal Finance Tracker in production.

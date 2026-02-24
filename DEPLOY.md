# نشر المشروع على GitHub و Production

## هيكل المشروع

```
portfolio/
├── src/                 # Frontend (React)
├── server/              # Backend (Express + SQLite)
├── dist/                # بناء React (يُنشأ عند npm run build)
└── package.json
```

## التطوير المحلي

### تشغيل Production محلياً (بناء + سيرفر واحد)
```bash
npm install
cd server && npm install && cd ..
npm start
```
يعمل على: http://localhost:3001 (الموقع + API + الداشبورد)

### 1. تشغيل Backend (للتطوير)
```bash
cd server
npm install
npm run dev
```
يعمل على: http://localhost:3001

### 2. تشغيل Frontend
```bash
npm install
npm run dev
```
يعمل على: http://localhost:5173

### 3. الداشبورد
- الرابط: http://localhost:5173/dashboard
- كلمة المرور الافتراضية: `admin123`
- غيّرها عبر متغير البيئة `DASHBOARD_PASSWORD`

## النشر على GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/Lwz299/portfolio.git
git push -u origin main
```

## النشر للإنتاج (Production)

### خيار 1: Railway (موصى به)
1. أنشئ حساب على [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. اختر المستودع `Lwz299/portfolio`
4. أضف متغيرات البيئة:
   - `DASHBOARD_PASSWORD` = كلمة مرور قوية
   - `NODE_ENV` = production
5. Build Command: `npm install && npm run build`
6. Start Command: `node server/index.js`
7. Root Directory: `/`

### خيار 2: Render
1. [render.com](https://render.com) → New Web Service
2. ربط GitHub
3. Build: `npm install && npm run build`
4. Start: `node server/index.js`
5. أضف `DASHBOARD_PASSWORD` في Environment

### خيار 3: VPS (Ubuntu)
```bash
# على السيرفر
git clone https://github.com/Lwz299/portfolio.git
cd portfolio
npm install
npm run build
DASHBOARD_PASSWORD=كلمة_مرور_قوية node server/index.js
```

استخدم PM2 للإبقاء على العملية قيد التشغيل:
```bash
npm install -g pm2
pm2 start server/index.js --name portfolio --env DASHBOARD_PASSWORD=كلمة_مرور_قوية
```

## ملاحظات

- **كلمة مرور الداشبورد**: غيّر `admin123` في production
- **CORS**: الـ API يقبل الطلبات من أي مصدر (للتطوير). في production يمكن تقييده
- **SQLite**: الملف `server/portfolio.db` يُنشأ تلقائياً. أضفه لـ .gitignore

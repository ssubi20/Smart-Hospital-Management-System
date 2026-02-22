🏥 Smart Hospital – Patient Management & Risk Prediction System

A full-stack web application that automates hospital patient triage by analyzing vital parameters and dynamically classifying patients into risk levels (Critical, High, Medium, Low).

🚑 Features

🧑‍⚕️ Patient Management
Add, view, update, and delete patient records

📊 AI-Based Risk Prediction
Automatic risk score calculation based on age, blood pressure, blood sugar, and symptoms

⚠️ Priority Classification
Patients categorized as Critical, High, Medium, or Low risk

📈 Dashboard Overview
Real-time statistics of total patients and risk distribution

📉 Analytics & Visualization
Pie chart for priority distribution and bar chart for risk score comparison

🔍 Search & Filter
Search patients by name and filter by priority level

🔄 Dynamic Recalculation
Risk score and priority update automatically when patient data changes

🛠️ Technology Stack
Frontend

React.js

Axios

Bootstrap

Chart.js

Backend

Node.js

Express.js

Mongoose

Database

MongoDB

📂 Project Structure
smart-hospital/
├── backend/
│   ├── models/
│   │   └── Patient.js
│   ├── routes/
│   │   └── patientRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── App.css
│   │   └── index.css
│   ├── public/
│   └── package.json
│
└── README.md
⚙️ Installation
1️⃣ Backend Setup
cd backend
npm install

Create .env file:

MONGO_URL=mongodb://127.0.0.1:27017/hospital

Run backend server:

node server.js

Backend runs at:

http://localhost:5000
2️⃣ Frontend Setup
cd frontend
npm install
npm start

Frontend runs at:

http://localhost:3000
🔗 API Endpoints
Method	Endpoint	Description
GET	/api/patients	Fetch all patients
POST	/api/patients/add	Add new patient
PUT	/api/patients/:id	Update patient & recalculate risk
DELETE	/api/patients/:id	Delete patient
🧠 Risk Calculation Logic

Risk score is calculated using rule-based logic:

Age > 60 → +20

BP > 140 → +20

Sugar > 200 → +20

Chest pain → +30

Fever → +10

Priority Mapping:

Score ≥ 80 → Critical

Score ≥ 50 → High

Score ≥ 20 → Medium

Score < 20 → Low

🖥️ Usage

Add patient details using the UI form

System calculates risk and assigns priority automatically

Dashboard updates in real time

Update patient vitals to dynamically recalculate risk

Visualize patient data using charts

Search, filter, or delete patient records

🔮 Future Enhancements

Integration with IoT health monitoring devices

Machine learning–based risk prediction

Role-based authentication (Doctor/Admin)

Real-time updates using WebSockets

Cloud deployment (AWS/Azure)

🎓 Academic Relevance

This project demonstrates:

Full-stack web development

REST API design

Healthcare data modeling

Automated decision support systems

Data visualization for clinical insights

📜 License

This project is developed for educational and research purposes.

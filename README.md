# 🏥 Smart Hospital – Patient Management & Risk Prediction System

A full-stack web application that automates hospital patient triage by analyzing vital parameters and dynamically classifying patients into risk levels such as **Critical, High, Medium, and Low**.

---

## 🚑 Features

- 🧑‍⚕️ **Patient Management**  
  Add, view, update, and delete patient records  

- 📊 **AI-Based Risk Prediction**  
  Automatic risk score calculation using age, BP, sugar, and symptoms  

- ⚠️ **Priority Classification**  
  Critical / High / Medium / Low  

- 📈 **Dashboard Overview**  
  Real-time patient statistics  

- 📉 **Analytics & Visualization**  
  Pie chart and bar chart for risk distribution  

- 🔍 **Search & Filter**  
  Search patients and filter by priority  

- 🔄 **Dynamic Risk Recalculation**  
  Risk updates automatically when vitals change  

---

## 🛠 Technology Stack

### Frontend
- React.js  
- Axios  
- Bootstrap  
- Chart.js  

### Backend
- Node.js  
- Express.js  
- Mongoose  

### Database
- MongoDB

## 🧠 Risk Calculation Logic

### Risk score is calculated using rule-based logic:

- Age > 60 → +20  
- BP > 140 → +20  
- Sugar > 200 → +20  
- Chest pain → +30  
- Fever → +10  

### Priority Mapping

- **Score ≥ 80** → Critical  
- **Score ≥ 50** → High  
- **Score ≥ 20** → Medium  
- **Score < 20** → Low  

---

## 🖥️ Usage

- Add patient details using the UI form  
- System calculates risk and assigns priority automatically  
- Dashboard updates in real time  
- Update patient vitals to dynamically recalculate risk  
- Visualize patient data using charts  
- Search, filter, or delete patient records  

---

## 🔮 Future Enhancements

- Integration with IoT health monitoring devices  
- Machine learning–based risk prediction  
- Role-based authentication (Doctor/Admin)  
- Real-time updates using WebSockets  
- Cloud deployment (AWS/Azure)  

---

## 🎓 Academic Relevance

### This project demonstrates:

- Full-stack web development  
- REST API design  
- Healthcare data modeling  
- Automated decision support systems  
- Data visualization for clinical insights  

---

## 📜 License

This project is developed for **educational and research purposes**.

## 📂 Project Structure

```text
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
└── README.md educational and research purposes.




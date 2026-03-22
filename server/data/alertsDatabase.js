const alerts = [
  {
    userID: "user_001",
    title: "Prescription Refill Required",
    issuerType: "pharmacy",
    issuerName: "MedPlus Pharmacy",
    information: "Your prescription for Metformin 500mg is due for refill. Only 3 days of supply remaining.",
    alertStatus: "high"
  },
  {
    "userID": "user_002",
    "title": "Abnormal Blood Pressure Reading",
    "issuerType": "doctor",
    "issuerName": "Dr. Sarah Moyo",
    "information": "Your last recorded blood pressure was 160/100 mmHg, which is above the normal range. Please schedule an appointment immediately.",
    "alertStatus": "critical"
  },
  {
    "userID": "user_003",
    "title": "Medication Interaction Warning",
    "issuerType": "pharmacy",
    "issuerName": "CityHealth Pharmacy",
    "information": "A potential interaction has been detected between Warfarin and Ibuprofen in your current prescriptions. Consult your doctor before taking both.",
    "alertStatus": "critical"
  },
  {
    "userID": "user_004",
    "title": "Lab Results Available",
    "issuerType": "doctor",
    "issuerName": "Dr. James Ncube",
    "information": "Your recent blood panel results are available for review. Cholesterol levels are slightly elevated.",
    "alertStatus": "moderate"
  },
  {
    "userID": "user_005",
    "title": "Missed Dose Reminder",
    "issuerType": "patient",
    "issuerName": "Self-Reported",
    "information": "You missed your morning dose of Lisinopril 10mg today. Take it as soon as possible unless it is close to your next scheduled dose.",
    "alertStatus": "high"
  },
  {
    "userID": "user_006",
    "title": "Upcoming Cardiology Appointment",
    "issuerType": "doctor",
    "issuerName": "Dr. Amara Dube",
    "information": "Reminder: You have a follow-up cardiology appointment scheduled in 48 hours. Please fast for 8 hours prior.",
    "alertStatus": "low"
  },
  {
    "userID": "user_007",
    "title": "Insulin Stock Low",
    "issuerType": "pharmacy",
    "issuerName": "QuickCare Pharmacy",
    "information": "Your insulin supply is critically low. Your next auto-refill is in 7 days. Contact the pharmacy to expedite.",
    "alertStatus": "critical"
  },
  {
    "userID": "user_008",
    "title": "Allergy Alert on New Prescription",
    "issuerType": "pharmacy",
    "issuerName": "WellPoint Pharmacy",
    "information": "The newly prescribed antibiotic Penicillin V conflicts with a known allergy on your medical record. Do not take this medication — contact your prescribing doctor.",
    "alertStatus": "critical"
  },
  {
    "userID": "user_009",
    "title": "Diabetic Glucose Level High",
    "issuerType": "patient",
    "issuerName": "Self-Reported",
    "information": "Patient reported fasting blood glucose of 240 mg/dL this morning. This is above the safe threshold.",
    "alertStatus": "high"
  },
  {
    "userID": "user_010",
    "title": "Routine Checkup Overdue",
    "issuerType": "doctor",
    "issuerName": "Dr. Tendai Khumalo",
    "information": "Your annual physical examination is 3 months overdue. Please book an appointment at your earliest convenience.",
    "alertStatus": "low"
  },
  {
    "userID": "user_011",
    "title": "Vaccination Due",
    "issuerType": "doctor",
    "issuerName": "Dr. Ruth Sibanda",
    "information": "You are due for your annual influenza vaccination. Visit any participating clinic or pharmacy to get vaccinated.",
    "alertStatus": "moderate"
  },
  {
    "userID": "user_012",
    "title": "Prescription Expired",
    "issuerType": "pharmacy",
    "issuerName": "HealthFirst Pharmacy",
    "information": "Your prescription for Atorvastatin 20mg has expired and cannot be refilled without a new prescription from your doctor.",
    "alertStatus": "high"
  },
  {
    "userID": "user_013",
    "title": "Chest Pain Reported",
    "issuerType": "patient",
    "issuerName": "Self-Reported",
    "information": "Patient reported intermittent chest pain and shortness of breath over the past 24 hours. Immediate medical evaluation is strongly advised.",
    "alertStatus": "critical"
  },
  {
    "userID": "user_014",
    "title": "Mental Health Check-In",
    "issuerType": "doctor",
    "issuerName": "Dr. Lebo Mthembu",
    "information": "Your monthly mental health check-in is due. Please complete the online assessment form or schedule a telehealth session.",
    "alertStatus": "low"
  },
  {
    "userID": "user_015",
    "title": "Antibiotic Course Incomplete",
    "issuerType": "pharmacy",
    "issuerName": "MedPlus Pharmacy",
    "information": "Records indicate you may not have completed your full 7-day Amoxicillin course. Stopping early can lead to antibiotic resistance.",
    "alertStatus": "moderate"
  },
  {
    "userID": "user_016",
    "title": "Kidney Function Test Required",
    "issuerType": "doctor",
    "issuerName": "Dr. Peter Mokoena",
    "information": "Based on your recent symptoms and medication profile, a kidney function (eGFR) test has been ordered. Please visit the lab within 5 days.",
    "alertStatus": "high"
  },
  {
    "userID": "user_017",
    "title": "Medication Dosage Updated",
    "issuerType": "doctor",
    "issuerName": "Dr. Fatima Osei",
    "information": "Your dosage for Levothyroxine has been updated from 50mcg to 75mcg. Please discard remaining old tablets and collect the updated prescription.",
    "alertStatus": "moderate"
  },
  {
    "userID": "user_018",
    "title": "Asthma Inhaler Nearly Empty",
    "issuerType": "patient",
    "issuerName": "Self-Reported",
    "information": "Patient indicated their rescue inhaler (Salbutamol) is nearly empty. A refill request has been sent to CityHealth Pharmacy.",
    "alertStatus": "high"
  },
  {
    "userID": "user_019",
    "title": "Post-Surgery Follow-Up Reminder",
    "issuerType": "doctor",
    "issuerName": "Dr. Emmanuel Banda",
    "information": "Your 2-week post-operative follow-up appointment is scheduled for tomorrow. Please bring your wound care log and any concerns.",
    "alertStatus": "moderate"
  },
  {
    "userID": "user_020",
    "title": "Insurance Pre-Authorization Pending",
    "issuerType": "pharmacy",
    "issuerName": "WellPoint Pharmacy",
    "information": "Pre-authorization from your insurance provider is still pending for Humira. Dispensing will be delayed until approval is received.",
    "alertStatus": "low"
  }
]
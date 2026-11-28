window.SAMPLE_ENVELOPE = {
  "schema_id": "myoncare-discharge",
  "schema_version": "1.0.0",
  "data": {
    "patient": {
      "name": "Erika Musterfrau",
      "address": "Beispielstraße 12, 80331 München",
      "date_of_birth": "1958-01-15",
      "insurance": { "insurer": "AOK Bayern", "insurance_number": "A123456789" }
    },
    "hospital_stay": {
      "admission_date": "2026-11-17",
      "discharge_date": "2026-11-26",
      "hospital": "Klinikum Beispielstadt",
      "department": "Cardiology",
      "ward": "Ward 4B"
    },
    "healthcare_provider": {
      "responsible_doctor": "Dr. med. Anna Schneider",
      "telephone": "+49 89 1234 5678",
      "address": "Klinikum Beispielstadt, Klinikstraße 1, 80333 München",
      "department": "Cardiology",
      "chief_doctor": "Prof. Dr. med. Jonas Weber",
      "other_contacts": ["Release planning: +49 89 1234 5600", "Family doctor: Dr. Lena Hoffmann"]
    },
    "letter": { "date": "2026-11-26", "status": "final" },
    "reason_for_admission": {
      "reason": "Worsening shortness of breath and leg swelling over one week.",
      "presumptive_diagnosis": "Acute decompensated heart failure"
    },
    "anamnesis": {
      "symptoms": ["Shortness of breath on exertion", "Swollen ankles", "Fatigue"],
      "symptom_onset": "About 7 days before admission",
      "timeline": ["Day -7: increasing breathlessness", "Day -3: ankle swelling", "Day 0: emergency admission"],
      "reason_for_hospital_stay": "Fluid overload with reduced heart function.",
      "previous_investigations": ["Echocardiogram 2025: EF 45%"],
      "pre_existing_conditions": ["Arterial hypertension", "Type 2 diabetes mellitus", "Chronic kidney disease stage 3"],
      "previous_operations": ["Appendectomy (1990)"],
      "medication_before_admission": [
        { "name": "Ramipril", "active_ingredient": "Ramipril", "strength": "5 mg", "dose": "1 tablet", "route": "oral", "frequency": "once daily", "duration": null, "dosage_schedule": { "morning": 1, "noon": 0, "evening": 0, "night": 0 }, "instructions": null },
        { "name": "Metformin", "active_ingredient": "Metformin", "strength": "850 mg", "dose": "1 tablet", "route": "oral", "frequency": "twice daily", "duration": null, "dosage_schedule": { "morning": 1, "noon": 0, "evening": 1, "night": 0 }, "instructions": null }
      ],
      "allergies": { "status": "documented", "items": ["Penicillin (skin rash)"] }
    },
    "diagnoses": {
      "main": [{ "text": "Acute decompensated heart failure", "icd10": "I50.14", "classification": "confirmed" }],
      "secondary": [
        { "text": "Arterial hypertension", "icd10": "I10.90", "classification": "confirmed" },
        { "text": "Type 2 diabetes mellitus", "icd10": "E11.90", "classification": "confirmed" },
        { "text": "Chronic kidney disease stage 3", "icd10": "N18.3", "classification": "confirmed" },
        { "text": "Possible pulmonary infection", "icd10": null, "classification": "suspected" }
      ],
      "other": [{ "text": "Appendectomy in history", "icd10": null, "classification": "historical" }],
      "multidrug_resistant_organisms": [],
      "infections": ["Mild urinary tract infection, treated during stay"]
    },
    "health_status_at_discharge": {
      "general_condition": "Stable, improved.",
      "orientation": "Fully oriented.",
      "nutrition_and_fluid_status": "Low-salt diet, fluid limit 1.5 L/day.",
      "respiratory_condition": "No oxygen requirement; mild breathlessness on stairs.",
      "physical_condition": "Weight 76.9 kg when leaving hospital.",
      "neurological_condition": "Unremarkable.",
      "wounds": "No open wounds.",
      "mobility": "Walks independently.",
      "persisting_symptoms": ["Mild breathlessness when climbing stairs"],
      "laboratory_findings": ["Creatinine 1.48 mg/dl", "Potassium 4.2 mmol/l"]
    },
    "diagnostics_during_stay": {
      "laboratory": ["NT-proBNP 4,800 pg/ml on admission", "Creatinine peak 1.81 mg/dl"],
      "imaging": ["Chest X-ray: pulmonary congestion, small pleural effusion"],
      "cardiology": ["ECG: sinus rhythm, no acute ischaemia", "Echocardiogram: EF 35%"],
      "microbiology": ["Urine culture: E. coli, sensitive"],
      "functional": [],
      "pathology": [],
      "other": []
    },
    "treatment_during_stay": {
      "medications": [
        { "name": "Furosemide IV", "active_ingredient": "Furosemide", "strength": "40 mg", "dose": "40 mg", "route": "intravenous", "frequency": "twice daily", "duration": "5 days", "dosage_schedule": null, "instructions": null }
      ],
      "wound_care": [],
      "nutritional_therapy": ["Low-salt diet with fluid restriction"],
      "operations": ["No operation required"],
      "other_treatments": ["Daily weight monitoring", "Physiotherapy"]
    },
    "hospital_course": {
      "patient_status_changes": ["Day 1-5: decongestion with IV diuretics, weight loss of 4.2 kg", "Day 6: switch to oral diuretic therapy"],
      "complications": ["Temporary rise in creatinine, monitored closely"],
      "treatment_changes": [
        { "change": "Started Torasemide", "reason": "Long-term diuretic after decongestion" },
        { "change": "Metformin dose reduced", "reason": "Reduced kidney function" }
      ]
    },
    "follow_up": {
      "doctors": ["Family doctor within 7 days", "Cardiologist Dr. Koch in 2 weeks"],
      "appointments": ["Cardiology outpatient clinic in 4 weeks"],
      "laboratory_monitoring": ["Kidney function and potassium within 1 week"],
      "further_investigations": ["Repeat echocardiogram in 3 months"],
      "medication_changes": [],
      "pending_test_results": [],
      "additional_therapy": ["Cardiac rehabilitation recommended"]
    },
    "discharge_medication": [
      { "name": "Torasemide", "active_ingredient": "Torasemide", "strength": "10 mg", "dose": "1 tablet", "route": "oral", "frequency": "once daily in the morning", "duration": "ongoing", "dosage_schedule": { "morning": 1, "noon": 0, "evening": 0, "night": 0 }, "instructions": "Weigh yourself every morning before taking it." },
      { "name": "Ramipril", "active_ingredient": "Ramipril", "strength": "5 mg", "dose": "1 tablet", "route": "oral", "frequency": "once daily", "duration": "ongoing", "dosage_schedule": { "morning": 1, "noon": 0, "evening": 0, "night": 0 }, "instructions": null },
      { "name": "Metformin", "active_ingredient": "Metformin", "strength": "500 mg", "dose": "1 tablet", "route": "oral", "frequency": "twice daily with meals", "duration": "ongoing", "dosage_schedule": { "morning": 1, "noon": 0, "evening": 1, "night": 0 }, "instructions": "Dose reduced compared to before admission. Take with meals." },
      { "name": "Atorvastatin", "active_ingredient": "Atorvastatin", "strength": "20 mg", "dose": "1 tablet", "route": "oral", "frequency": "once daily at night", "duration": "ongoing", "dosage_schedule": { "morning": 0, "noon": 0, "evening": 0, "night": 1 }, "instructions": null },
      { "name": "Insulin glargine pen", "active_ingredient": "Insulin glargine", "strength": "100 units/ml", "dose": "12 units", "route": "subcutaneous injection", "frequency": "once daily in the evening", "duration": "ongoing", "dosage_schedule": { "morning": 0, "noon": 0, "evening": 1, "night": 0 }, "instructions": "Rotate injection sites. Device training was provided." },
      { "name": "Paracetamol", "active_ingredient": "Paracetamol", "strength": "500 mg", "dose": "1 tablet", "route": "oral", "frequency": "as needed, max. 3 per day", "duration": null, "dosage_schedule": null, "instructions": "Only if needed for pain." }
    ],
    "benefits_and_work": {
      "benefits_provided": ["Medication supply for 7 days", "Referral for cardiac rehabilitation"],
      "unable_to_work": true,
      "documented_until": "2026-12-10",
      "certificate_details": "Certificate of incapacity for work issued at discharge until 10 Dec 2026."
    },
    "other": {
      "allergies": { "status": "documented", "items": ["Penicillin (skin rash)"] },
      "care_level": "No care level",
      "social_situation": "Lives with spouse, independent in daily activities.",
      "implants": []
    }
  },
  "evidence": {
    "/patient/name": [{ "source_text": "Erika Musterfrau", "page": 1, "bounding_box": null, "confidence": 0.99 }],
    "/hospital_stay/discharge_date": [{ "source_text": "Discharged on 26.11.2026", "page": 1, "bounding_box": null, "confidence": 0.96 }],
    "/diagnoses/main/0/icd10": [{ "source_text": "I50.14", "page": 1, "bounding_box": null, "confidence": 0.93 }],
    "/benefits_and_work/documented_until": [{ "source_text": "Unable to work until 10 Dec 2026", "page": 2, "bounding_box": null, "confidence": 0.88 }]
  },
  "warnings": [],
  "validation_issues": [
    { "path": "/diagnoses/secondary/3/icd10", "code": "icd10_not_in_document", "message": "No ICD-10 code was printed for this diagnosis." }
  ],
  "review_status": "review_needed",
  "ocr_provider": "sample-fixture",
  "extractor_provider": "sample-fixture"
};

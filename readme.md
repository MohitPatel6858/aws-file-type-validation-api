# 📂 AWS File Type Validation API

<p align="center">

![AWS](https://img.shields.io/badge/AWS-Serverless-orange?logo=amazonaws)
![Amazon S3](https://img.shields.io/badge/Amazon-S3-569A31?logo=amazons3)
![AWS Lambda](https://img.shields.io/badge/AWS-Lambda-FF9900?logo=awslambda)
![API Gateway](https://img.shields.io/badge/API-Gateway-7B42BC)
![Amazon CloudWatch](https://img.shields.io/badge/Amazon-CloudWatch-FF9900)
![HTML5](https://img.shields.io/badge/HTML-5-E34F26?logo=html5)
![CSS3](https://img.shields.io/badge/CSS-3-1572B6?logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Completed-success)

</p>

---

# 📌 Project Overview

AWS File Type Validation API is a **Serverless File Validation System** built using **AWS Cloud Services**.

The application allows users to upload files through a modern web interface. The backend validates the uploaded file extension using **AWS Lambda**. Only **PDF (.pdf)** and **TXT (.txt)** files are accepted and uploaded to **Amazon S3**, while unsupported file types are rejected.

This project demonstrates how **Amazon API Gateway**, **AWS Lambda**, **Amazon S3**, and **Amazon CloudWatch** work together to build a secure, scalable, and serverless file validation solution.

---

# 🚀 Live Demo

### 🌐 Website

👉 **http://mohit-patel-s3.s3-website.ap-south-1.amazonaws.com**

---

# 🏗️ AWS Architecture

<p align="center">
<img src="https://github.com/user-attachments/assets/a6446770-ab94-4395-a097-86cdac27f54b" width="100%" alt="AWS File Type Validation API Architecture">
</p>

---

# ✨ Features

- 📄 Accepts only **PDF (.pdf)** and **TXT (.txt)** files
- ❌ Rejects unsupported file types
- ☁️ Uploads valid files to Amazon S3
- ⚡ Serverless backend powered by AWS Lambda
- 🌐 REST API using Amazon API Gateway
- 📊 CloudWatch Logging & Monitoring
- 🎨 Modern Responsive Frontend
- 🌍 Returns AWS Region in API Response

---

# 📸 Application Screenshots

## 🏠 Home Page

<img src="https://github.com/user-attachments/assets/d673c4a2-4bab-426a-8b46-7a529c00a221">

---

## ✅ File Accepted

<img src="https://github.com/user-attachments/assets/5b2f7958-c7cd-499d-af4b-7d1ead64e9ec">

---

## ❌ File Rejected

<img src="https://github.com/user-attachments/assets/731a42c3-8650-4ae0-bf0d-115b59bf414d">

---

# ☁️ AWS Services Used

| Service | Purpose |
|---------|---------|
| Amazon S3 | Static Website Hosting & Valid File Storage |
| Amazon API Gateway | REST API Communication |
| AWS Lambda | File Validation Logic |
| Amazon CloudWatch | Monitoring & Logging |
| AWS IAM | Permission Management |

---

# 🌐 Amazon S3

The frontend is hosted using **Amazon S3 Static Website Hosting**. After validation, all supported files are securely uploaded and stored in an Amazon S3 bucket.

<img src="https://github.com/user-attachments/assets/2ac69797-53ca-4ba9-ac78-cd8237464f9c">

---

# 🚪 Amazon API Gateway

Amazon API Gateway acts as the entry point for the application and exposes the REST endpoint used by the frontend.

### REST API

- POST `/upload`

<img src="https://github.com/user-attachments/assets/298a2741-7c89-4ead-986b-04c4c1404d4b">

---

# ⚡ AWS Lambda

AWS Lambda performs all backend processing for file validation.

### Responsibilities

- Validate uploaded file extension
- Accept only PDF and TXT files
- Reject unsupported file types
- Upload valid files to Amazon S3
- Return JSON response
- Generate CloudWatch execution logs

<img src="https://github.com/user-attachments/assets/641bc860-a813-4262-82fa-b886ca09f913">

---

# 📊 Amazon CloudWatch

Amazon CloudWatch captures Lambda execution logs and helps monitor application performance, requests, and debugging.

<img src="https://github.com/user-attachments/assets/222a1e81-098c-47a3-9240-5467a932e40b">

---

# 🔄 Project Workflow

```text
                              👤 User
                                 │
                                 ▼
                  Amazon S3 Static Website Hosting
                  (HTML • CSS • JavaScript Frontend)
                                 │
                                 │ Upload File
                                 ▼
                      Amazon API Gateway (POST)
                                 │
                                 ▼
                    AWS Lambda - File Validation
                                 │
          ┌──────────────────────┴──────────────────────┐
          │                                             │
          ▼                                             ▼
 Validate File Extension                     Write Execution Logs
 (.pdf / .txt ?)                             Amazon CloudWatch
          │
     ┌────┴────┐
     │         │
     ▼         ▼
 Valid File   Invalid File
     │         │
     ▼         ▼
Upload to   Return Error
Amazon S3     Response
     │         │
     └────┬────┘
          │
          ▼
  Return JSON Response
          │
          ▼
        Frontend
          │
          ▼
Display Success / Failure Message
```

---

# 📌 API Response

### ✅ Accepted

```json
{
  "message": "File Accepted",
  "region": "ap-south-1"
}
```

### ❌ Rejected

```json
{
  "message": "File Rejected",
  "region": "ap-south-1"
}
```

---

# 💻 Technology Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### AWS Cloud

- Amazon S3
- Amazon API Gateway
- AWS Lambda
- Amazon CloudWatch
- AWS IAM

### Tools

- Git
- GitHub

---

# 📂 Project Structure

```text
AWS-File-Type-Validation-API
│
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
```

---

# 📚 Learning Outcomes

This project helped me gain practical experience in:

- AWS Serverless Architecture
- Amazon API Gateway
- AWS Lambda
- Amazon S3 Static Website Hosting
- Amazon S3 Object Storage
- Amazon CloudWatch
- IAM Roles & Policies
- REST API Development
- Backend File Validation
- AWS Service Integration

---

# 🚀 Future Improvements

- User Authentication using Amazon Cognito
- File Size Validation
- MIME Type Validation
- Upload History using Amazon DynamoDB
- Generate Pre-Signed S3 URLs
- Upload Analytics Dashboard

---

# 👨‍💻 Developer

## Mohit Patel

**B.Tech – Artificial Intelligence & Machine Learning**

AWS Cloud | Java | Web Development

### Connect with Me

- GitHub: https://github.com/MohitPatel6858

---

# ⭐ Show Your Support

If you found this project useful or interesting, please consider giving this repository a ⭐ on GitHub.

Your support motivates me to build more AWS Cloud Projects.

---

## 📜 License

This project is developed for educational purposes and learning AWS Serverless technologies.

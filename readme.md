# 📂 AWS File Type Validation API

<p align="center">

![AWS](https://img.shields.io/badge/AWS-Serverless-orange?logo=amazonaws)
![Amazon S3](https://img.shields.io/badge/Amazon-S3-569A31?logo=amazons3)
![AWS Lambda](https://img.shields.io/badge/AWS-Lambda-FF9900?logo=awslambda)
![API Gateway](https://img.shields.io/badge/API-Gateway-blue)
![CloudWatch](https://img.shields.io/badge/Amazon-CloudWatch-FF9900)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

</p>

A **Serverless File Validation API** built using **AWS Lambda**, **Amazon API Gateway**, **Amazon S3**, and **Amazon CloudWatch**.

The application validates uploaded files based on their extension. Only **PDF (.pdf)** and **Text (.txt)** files are accepted and uploaded to Amazon S3, while unsupported file types are rejected by the backend.

---

# 🚀 Features

- 📄 Accepts only PDF and TXT files
- ❌ Rejects unsupported file types
- ☁️ Uploads valid files to Amazon S3
- ⚡ Serverless backend using AWS Lambda
- 🌐 REST API powered by Amazon API Gateway
- 📊 CloudWatch Logging & Monitoring
- 🎨 Responsive Frontend
- 🌍 Returns AWS Region in API Response

---

# 🛠️ Technology Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### AWS Services

- Amazon API Gateway
- AWS Lambda
- Amazon S3
- Amazon CloudWatch

### Tools

- Git
- GitHub

---

# 🏗️ AWS Architecture

```text
                 User
                   │
                   ▼
      HTML • CSS • JavaScript Frontend
                   │
             HTTP Request
                   │
                   ▼
          Amazon API Gateway
                   │
                   ▼
            AWS Lambda Function
              │            │
              ▼            ▼
       Amazon S3     CloudWatch Logs
```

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

# 📸 Project Screenshots

## 🏠 Home Page

<img width="1020" src="https://github.com/user-attachments/assets/d673c4a2-4bab-426a-8b46-7a529c00a221">

---

## ✅ File Accepted

<img width="1137" src="https://github.com/user-attachments/assets/5b2f7958-c7cd-499d-af4b-7d1ead64e9ec">

---

## ❌ File Rejected

<img width="1008" src="https://github.com/user-attachments/assets/731a42c3-8650-4ae0-bf0d-115b59bf414d">

---

## ☁️ Amazon S3 Bucket

<img width="1213" src="https://github.com/user-attachments/assets/2ac69797-53ca-4ba9-ac78-cd8237464f9c">

---

## ⚡ AWS Lambda Function

<img width="1890" src="https://github.com/user-attachments/assets/641bc860-a813-4262-82fa-b886ca09f913">

---

## 📊 CloudWatch Logs

<img width="1594" src="https://github.com/user-attachments/assets/222a1e81-098c-47a3-9240-5467a932e40b">

---

# 🔄 Workflow

```text
User

↓

Frontend (HTML, CSS, JavaScript)

↓

Amazon API Gateway

↓

AWS Lambda

├── Validate File Type

├── Valid File (.pdf/.txt)
│      │
│      ▼
│  Upload to Amazon S3

└── Invalid File
       │
       ▼
 Return Error Response

↓

CloudWatch Logs

↓

Response Returned to User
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

# 📚 Learning Outcomes

Through this project I learned:

- Building REST APIs using Amazon API Gateway
- Creating Serverless Applications with AWS Lambda
- Uploading Files to Amazon S3
- Backend File Validation
- Logging & Monitoring using CloudWatch
- Connecting Frontend with AWS Services
- Working with AWS Serverless Architecture

---

# 🚀 Future Improvements

- Amazon Cognito Authentication
- File Size Validation
- MIME Type Validation
- Upload History using DynamoDB
- Generate Pre-Signed S3 URLs
- Upload Analytics Dashboard

---

# 👨‍💻 Developer

**Mohit Patel**

**B.Tech – Artificial Intelligence & Machine Learning (AIML)**

### Currently Learning

- ☁️ AWS Cloud
- ☕ Java
- 🌐 REST APIs
- 🛠️ Git & GitHub

GitHub

**https://github.com/MohitPatel6858**

---

⭐ **If you found this project useful, please consider giving this repository a Star on GitHub.**

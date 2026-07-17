# 📂 AWS File Type Validation API

A **Serverless File Validation API** built using **AWS Lambda**, **Amazon API Gateway**, **Amazon S3**, and **Amazon CloudWatch**. This application validates uploaded files based on their file extension. Only **PDF** and **TXT** files are accepted and stored in Amazon S3, while unsupported file types are rejected by the backend.

---

## 🚀 Features

- 📄 Accepts only **.pdf** and **.txt** files
- ❌ Rejects unsupported file types
- ☁️ Uploads valid files to Amazon S3
- ⚡ Serverless backend powered by AWS Lambda
- 🌐 REST API using Amazon API Gateway
- 📊 CloudWatch logging and monitoring
- 🎨 Modern responsive frontend
- 🌍 Returns AWS Region in API response

---

## 🛠️ Tech Stack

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
     HTML / CSS / JavaScript Frontend
                   │
                   ▼
          Amazon API Gateway
                   │
                   ▼
            AWS Lambda Function
             │               │
             ▼               ▼
       Amazon S3       CloudWatch Logs
```

---

## 📂 Project Structure

```text
AWS-File-Type-Validation-API/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
```

---

# 📷 Project Screenshots

## 🏠 Home Page

<img width="1020" alt="Home Page" src="https://github.com/user-attachments/assets/d673c4a2-4bab-426a-8b46-7a529c00a221" />

---

## ✅ File Accepted

<img width="1137" alt="File Accepted" src="https://github.com/user-attachments/assets/5b2f7958-c7cd-499d-af4b-7d1ead64e9ec" />

---

## ❌ File Rejected

<img width="1008" alt="File Rejected" src="https://github.com/user-attachments/assets/731a42c3-8650-4ae0-bf0d-115b59bf414d" />

---

## ☁️ Amazon S3 Bucket

<img width="1213" alt="Amazon S3 Bucket" src="https://github.com/user-attachments/assets/2ac69797-53ca-4ba9-ac78-cd8237464f9c" />

---

## ⚡ AWS Lambda Function

<img width="1890" alt="AWS Lambda Function" src="https://github.com/user-attachments/assets/641bc860-a813-4262-82fa-b886ca09f913" />

---

## 📊 CloudWatch Logs

<img width="1594" alt="CloudWatch Logs" src="https://github.com/user-attachments/assets/222a1e81-098c-47a3-9240-5467a932e40b" />

---

# 🔄 Workflow

1. User selects any file from the web application.
2. The frontend sends the file to Amazon API Gateway.
3. API Gateway invokes the AWS Lambda function.
4. Lambda validates the uploaded file.
5. If the file extension is **.pdf** or **.txt**, the file is uploaded to Amazon S3.
6. Unsupported file types are rejected.
7. CloudWatch records request logs and execution details.
8. The API returns the validation result to the frontend.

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

# 🎯 Learning Outcomes

Through this project I learned:

- Building REST APIs using Amazon API Gateway
- Creating serverless applications with AWS Lambda
- Uploading files to Amazon S3
- File validation using backend logic
- Logging and monitoring with Amazon CloudWatch
- Connecting a frontend application with AWS services
- Working with serverless architecture

---

# 🚀 Future Improvements

- 🔐 User Authentication (Amazon Cognito)
- 📄 File size validation
- 🗂️ MIME type validation
- 🗃️ Upload history using Amazon DynamoDB
- 🔗 Generate Pre-signed S3 URLs
- 📊 Upload analytics dashboard

---

# 👨‍💻 Author

**Mohit Patel**

**B.Tech – Artificial Intelligence & Machine Learning (AIML)**

### Currently Learning

- ☁️ AWS Cloud
- ☕ Java
- 🌐 REST APIs
- 🛠️ Git & GitHub

### GitHub

**https://github.com/MohitPatel6858**

---

## ⭐ Support

If you found this project helpful, please consider giving it a **⭐ Star** on GitHub.

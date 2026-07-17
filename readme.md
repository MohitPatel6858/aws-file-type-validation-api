# 📂 AWS File Type Validation API

A serverless AWS application that validates uploaded files based on their file extension. Only **.pdf** and **.txt** files are accepted and stored in Amazon S3, while all other file types are rejected. The application is built using **AWS Lambda**, **Amazon API Gateway**, **Amazon S3**, **CloudWatch**, and a responsive **HTML, CSS, and JavaScript** frontend.

---

## 🚀 Features

- 📄 Accepts only **.pdf** and **.txt** files
- ❌ Rejects unsupported file types
- ☁️ Uploads valid files to Amazon S3
- ⚡ Serverless backend using AWS Lambda
- 🌐 REST API using Amazon API Gateway
- 📊 Request logging with Amazon CloudWatch
- 🎨 Responsive and modern frontend
- 🌍 Displays AWS Region in API response

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### AWS Services
- Amazon S3
- AWS Lambda
- Amazon API Gateway
- Amazon CloudWatch

---

# 🏗️ Project Architecture

```text
             User
               │
               ▼
     HTML / CSS / JavaScript
               │
               ▼
        Amazon API Gateway
               │
               ▼
          AWS Lambda
         /          \
        ▼            ▼
 Amazon S3      CloudWatch
```

---

# 📂 Project Structure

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

<img width="791" alt="Home Page" src="https://github.com/user-attachments/assets/7922e70a-30d6-4570-808c-3aa34061ab24" />

---

## ✅ File Accepted

<img width="814" alt="File Accepted" src="https://github.com/user-attachments/assets/8a559f0c-e8a1-4e75-8a26-e1f71bb5d383" />

---

## ❌ File Rejected

<img width="1542" alt="File Rejected" src="https://github.com/user-attachments/assets/80afbf6d-971f-4ef8-b71a-18b5b58ed53e" />

---

## ☁️ Amazon S3 Bucket

<img width="1111" alt="S3 Bucket" src="https://github.com/user-attachments/assets/0637de6b-3b48-4377-a7ae-ecffe8eb1f47" />

---

## ⚡ AWS Lambda Function

<img width="538" alt="Lambda Function" src="https://github.com/user-attachments/assets/f23c7cce-3dff-4b27-ba12-ec89d2a6e63b" />

---

## 📊 CloudWatch Logs

<img width="1623" alt="CloudWatch Logs" src="https://github.com/user-attachments/assets/fcbe7ae9-ce50-4e1b-9f7b-627f5fc6f105" />

---

# 🔄 Workflow

1. User selects a file from the frontend.
2. The frontend sends the file to Amazon API Gateway.
3. API Gateway invokes the AWS Lambda function.
4. Lambda validates the file extension.
5. If the file is **.pdf** or **.txt**, it is uploaded to Amazon S3.
6. Unsupported file types are rejected.
7. Lambda records the request details in Amazon CloudWatch.
8. The API returns the validation result and AWS region to the frontend.

---

# 📌 API Response

### Accepted File

```json
{
  "message": "File Accepted",
  "region": "ap-south-1"
}
```

### Rejected File

```json
{
  "message": "File Rejected",
  "region": "ap-south-1"
}
```

---

# 🎯 Learning Outcomes

- Building REST APIs with Amazon API Gateway
- Creating AWS Lambda functions
- Uploading files to Amazon S3
- Implementing serverless architecture
- Logging and monitoring with CloudWatch
- Connecting a frontend with AWS services
- Handling file validation in a serverless environment

---

# 🔮 Future Improvements

- Support drag-and-drop file uploads
- Validate MIME types in addition to file extensions
- Add user authentication using Amazon Cognito
- Store upload history in Amazon DynamoDB
- Generate pre-signed URLs for secure uploads

---

# 👨‍💻 Author

**Mohit Patel**

B.Tech – Artificial Intelligence & Machine Learning

Learning AWS Cloud & Java Development

---
⭐ If you found this project helpful, consider giving it a **Star** on GitHub.

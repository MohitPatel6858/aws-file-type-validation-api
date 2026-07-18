# ☁️ Amazon S3

The validated files are securely stored in an Amazon S3 bucket. Only supported file types (`.pdf` and `.txt`) are uploaded, while unsupported files are rejected by the Lambda function.

<img src="YOUR S3 IMAGE">

---

# 🚪 Amazon API Gateway

Amazon API Gateway exposes the REST endpoint that receives file upload requests from the frontend and forwards them to AWS Lambda.

<img src="YOUR API IMAGE">

---

# ⚡ AWS Lambda

The Lambda function validates the uploaded file extension.

Responsibilities

- Validate file extension
- Accept only PDF and TXT files
- Upload valid files to Amazon S3
- Reject unsupported files
- Return JSON response
- Generate CloudWatch logs

<img src="YOUR LAMBDA IMAGE">

---

# 📊 Amazon CloudWatch

Amazon CloudWatch captures Lambda execution logs and helps monitor application performance and debugging.

<img src="YOUR CLOUDWATCH IMAGE">

# S3 CORS Configuration Guide

Your upload failed because the AWS S3 bucket is blocking the request from your browser (`http://localhost:3000`). This is a security feature called CORS (Cross-Origin Resource Sharing).

To fix this, you need to update your S3 Bucket permissions:

1. Log in to the [AWS Console](https://s3.console.aws.amazon.com/s3/buckets).
2. Navigate to your bucket: **graphline-style-jobs** (or whatever you named it).
3. Click on the **Permissions** tab.
4. Scroll down to **Cross-origin resource sharing (CORS)**.
5. Click **Edit** and paste the following configuration:

```json
[
    {
        "AllowedHeaders": [
            "*"
        ],
        "AllowedMethods": [
            "PUT",
            "POST",
            "DELETE",
            "GET"
        ],
        "AllowedOrigins": [
            "http://localhost:3000"
        ],
        "ExposeHeaders": [
            "ETag"
        ],
        "MaxAgeSeconds": 3000
    }
]
```

> **Note**: In production, you should replace `http://localhost:3000` with your actual domain name (e.g., `https://graphline.net`).

6. Click **Save changes**.
7. Try uploading again.


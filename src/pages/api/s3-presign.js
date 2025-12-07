import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]";

const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // 1. Authenticate the user
  const session = await getServerSession(req, res, authOptions);
  
  if (!session) {
    return res.status(401).json({ message: 'Unauthorized. Please sign in.' });
  }

  try {
    const { name, type, styleName } = req.body;
    
    if (!name || !type || !styleName) {
        return res.status(400).json({ message: 'Missing required fields (name, type, styleName)' });
    }

    // 2. Construct User-Specific Path
    // Format: users/{user_email}/{style_name}/{file_name}
    // Sanitize email and styleName to prevent path traversal or invalid chars
    const safeEmail = session.user.email.replace(/[^a-zA-Z0-9@._-]/g, '_');
    const safeStyleName = styleName.replace(/[^a-zA-Z0-9_-]/g, '_');
    const s3Key = `users/${safeEmail}/${safeStyleName}/${name}`;
    
    const fileParams = {
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: s3Key,
      ContentType: type,
    };

    const command = new PutObjectCommand(fileParams);
    const url = await getSignedUrl(s3Client, command, { expiresIn: 3600 });

    res.status(200).json({ url, key: s3Key });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating presigned URL' });
  }
}

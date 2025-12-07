# Graphline

AI-driven visual tools platform.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up Environment Variables:
   Create a `.env.local` file in the root directory:
   ```
   AWS_ACCESS_KEY_ID=your_access_key
   AWS_SECRET_ACCESS_KEY=your_secret_key
   AWS_REGION=your_region
   AWS_BUCKET_NAME=your_bucket_name
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## Features

- **Upload Dropzone**: Drag & drop file upload with preview and selection capabilities. Uploads directly to AWS S3 via presigned URLs.
- **Photo Generator**: Interface for AI image generation with LoRA model selection.

## Tech Stack

- Next.js (Pages Router)
- Tailwind CSS
- AWS SDK (S3)
- React Dropzone
- Lucide React (Icons)

import { NextResponse } from 'next/server';
import { S3Client, ListBucketsCommand } from '@aws-sdk/client-s3';

export async function GET() {
  try {
    // Check if credentials are provided in the environment map
    const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
    const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
    const region = process.env.AWS_REGION || 'us-east-1';

    // If credentials are not set or are placeholders, return a graceful mock response.
    if (!accessKeyId || !secretAccessKey || accessKeyId === 'YOUR_AWS_ACCESS_KEY_ID') {
      return NextResponse.json({
        success: true,
        isMock: true,
        message: 'No valid AWS credentials found in .env.local. Returning demo data.',
        buckets: [
          { Name: 'demo-assets-bucket-prod', CreationDate: new Date().toISOString() },
          { Name: 'analytics-data-archive-s3', CreationDate: new Date().toISOString() },
          { Name: 'user-uploads-us-east-1', CreationDate: new Date().toISOString() },
        ],
      });
    }

    const s3Client = new S3Client({
      region,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });

    const command = new ListBucketsCommand({});
    const data = await s3Client.send(command);

    return NextResponse.json({
      success: true,
      isMock: false,
      message: 'Successfully retrieved buckets from AWS S3.',
      buckets: data.Buckets || [],
    });
  } catch (error: any) {
    console.error('AWS API Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to communicate with AWS' },
      { status: 500 }
    );
  }
}

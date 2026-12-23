import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

function getS3Config() {
  const accessKeyId = (
    process.env.AWS_ACCESS_KEY_ID ||
    process.env.VITE_AWS_ACCESS_KEY_ID ||
    ''
  ).trim();
  const secretAccessKey = (
    process.env.AWS_SECRET_ACCESS_KEY ||
    process.env.VITE_AWS_SECRET_ACCESS_KEY ||
    ''
  ).trim();
  const region = (
    process.env.AWS_REGION ||
    process.env.VITE_AWS_REGION ||
    'ap-south-1'
  ).trim();
  const bucket = (
    process.env.S3_BUCKET_NAME ||
    process.env.VITE_S3_BUCKET_NAME ||
    'jsjcard-business'
  ).trim();

  return { accessKeyId, secretAccessKey, region, bucket };
}

export async function POST(request) {
  console.log('--> [POST /api/upload] Incoming S3 file upload request received');
  try {
    const { accessKeyId, secretAccessKey, region, bucket } = getS3Config();

    if (!accessKeyId || !secretAccessKey || !bucket || accessKeyId.includes('*') || secretAccessKey.includes('*')) {
      console.error('--> [POST /api/upload] Missing or masked AWS S3 credentials');
      return NextResponse.json(
        {
          detail:
            'AWS S3 credentials are missing or still contain masked "*" placeholders in environment variables.',
        },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('image') || formData.get('file');

    console.log(
      '--> [POST /api/upload] Extracted file field:',
      file && typeof file !== 'string'
        ? { name: file.name, size: file.size, type: file.type }
        : null
    );

    if (!file || typeof file === 'string') {
      return NextResponse.json({ detail: "No valid file provided under 'image' field" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const safeName = (file.name || 'uploaded_file.png').replace(/[^a-zA-Z0-9._-]/g, '_');
    const uniqueSuffix = crypto.randomUUID().slice(0, 8);
    const key = `micm-uploads/${Date.now()}-${uniqueSuffix}-${safeName}`;
    const contentType = file.type || 'application/octet-stream';

    const s3 = new S3Client({
      region,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });

    const baseParams = {
      Bucket: bucket,
      Key: key,
      Body: buffer,
      ContentType: contentType,
    };

    try {
      await s3.send(new PutObjectCommand({ ...baseParams, ACL: 'public-read' }));
    } catch (aclErr) {
      const msg = String(aclErr?.name || '') + ' ' + String(aclErr?.message || '');
      if (msg.includes('AccessControlListNotSupported') || msg.includes('ACL')) {
        console.warn('--> [POST /api/upload] Bucket has ACLs disabled, retrying without ACL...');
        await s3.send(new PutObjectCommand(baseParams));
      } else {
        throw aclErr;
      }
    }

    const baseUrl = process.env.S3_PUBLIC_BASE_URL
      ? process.env.S3_PUBLIC_BASE_URL.replace(/\/+$/, '')
      : `https://${bucket}.s3.${region}.amazonaws.com`;
    const s3Url = `${baseUrl}/${key}`;

    console.log('--> [POST /api/upload] S3 Upload Success! URL:', s3Url);
    return NextResponse.json({
      success: true,
      url: s3Url,
      display_url: s3Url,
      key,
      bucket,
      source: 's3',
    });
  } catch (error) {
    console.error('--> [POST /api/upload] S3 Upload Error:', error);
    return NextResponse.json(
      { detail: 'Failed to upload file to S3: ' + (error.message || 'Unknown error') },
      { status: 500 }
    );
  }
}

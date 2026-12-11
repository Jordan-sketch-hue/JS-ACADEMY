import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

let _r2: S3Client | null = null;

function getR2() {
  if (!_r2) {
    _r2 = new S3Client({
      region: "auto",
      endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID!,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
      },
    });
  }
  return _r2;
}

const BUCKET = () => process.env.R2_BUCKET_NAME ?? "lucky-money-media";
const PUBLIC_DOMAIN = () => process.env.R2_PUBLIC_DOMAIN ?? "";

export function getPublicUrl(key: string) {
  return `${PUBLIC_DOMAIN()}/${key}`;
}

export async function getPrivateDownloadUrl(key: string, expiresIn = 3600) {
  return await getSignedUrl(
    getR2(),
    new GetObjectCommand({ Bucket: BUCKET(), Key: key }),
    { expiresIn }
  );
}

export async function uploadFile(
  key: string,
  body: Buffer | Uint8Array,
  contentType: string,
  isPublic = false
) {
  await getR2().send(
    new PutObjectCommand({
      Bucket: BUCKET(),
      Key: key,
      Body: body,
      ContentType: contentType,
      ACL: isPublic ? "public-read" : "private",
    })
  );
  return key;
}

export async function deleteFile(key: string) {
  await getR2().send(new DeleteObjectCommand({ Bucket: BUCKET(), Key: key }));
}

export function buildKey(category: string, filename: string) {
  const ts = Date.now();
  const safe = filename.replace(/[^a-zA-Z0-9._-]/g, "_");
  return `${category}/${ts}-${safe}`;
}

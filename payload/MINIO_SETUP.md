# MinIO Integration with PayloadCMS Setup

## Configuration Complete! ✅

Your PayloadCMS is now configured to use MinIO for media storage. Here's what was set up:

### 1. Environment Variables (in .env)
```
S3_BUCKET=payload-bucket
S3_REGION=us-east-1
S3_ACCESS_KEY_ID=HtHqP00nhE7caFoeymn6
S3_SECRET_ACCESS_KEY=lDddvdImECg7EvYnEpCL68G67tfDL9f7uO1wtEyM
S3_ENDPOINT=http://localhost:9001
```

### 2. PayloadCMS Configuration
- Added `@payloadcms/storage-s3` dependency
- Configured S3 storage adapter in `payload.config.ts`
- Updated Media collection to use S3 storage
- Removed local file storage configuration

### 3. MinIO Setup Required
Before testing uploads, make sure:

1. **MinIO Server is Running**: Your MinIO server should be accessible at `http://localhost:9001`

2. **Create the Bucket**: 
   - Access MinIO Console at `http://localhost:9001` 
   - Login with your credentials:
     - Access Key: `HtHqP00nhE7caFoeymn6`
     - Secret Key: `lDddvdImECg7EvYnEpCL68G67tfDL9f7uO1wtEyM`
   - Create a bucket named `payload-bucket`

3. **Set Bucket Policy** (Optional but recommended):
   - Make the bucket publicly readable for web access
   - Or configure proper access policies as needed

### 4. Testing the Setup

1. **Start PayloadCMS**: `pnpm dev` (already running at http://localhost:3001)

2. **Test File Upload**:
   - Go to http://localhost:3001/admin
   - Navigate to Media collection
   - Try uploading an image
   - Files should now be stored in MinIO instead of local filesystem

### 5. Verification
- Uploaded files will be stored in MinIO at: `payload-bucket/media/`
- File URLs will use the MinIO endpoint
- All image variations (thumbnail, medium, large, etc.) will be generated and stored in MinIO

### 6. Production Considerations
- For production, replace `http://localhost:9001` with your actual MinIO server URL
- Consider using HTTPS endpoints
- Set up proper bucket policies and access controls
- Configure CDN if needed for better performance

### Key Changes Made:
1. **payload.config.ts**: Added S3 storage adapter configuration
2. **Media.ts**: Removed local storage settings
3. **.env**: Added MinIO connection details
4. **package.json**: Added `@payloadcms/storage-s3` dependency

The integration is now complete! Your PayloadCMS will store all media files in MinIO instead of the local filesystem.

import { handleUpload } from '@vercel/blob/client';
export async function POST(request) {
  try {
    return Response.json(await handleUpload({ request, body: await request.json(),
      onBeforeGenerateToken: async (pathname) => {
        if (!/^TRANSFER_SECRET\/(FOTO|VIDEO|DOKUMEN|APK|AUDIO|LAINNYA)\/[^/]+$/.test(pathname)) throw new Error('Path ditolak');
        return { maximumSizeInBytes: 500 * 1024 * 1024, addRandomSuffix: true };
      } }));
  } catch (e) { return Response.json({ error: e.message }, { status: 400 }); }
}

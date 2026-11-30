import { NextResponse } from 'next/server';
import { ExtractError, extractOrder } from '@/lib/extract';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const MAX_FILE_BYTES = 4 * 1024 * 1024;

function errorResponse(error: unknown) {
  if (error instanceof ExtractError) {
    return NextResponse.json(
      { ok: false, error: error.message },
      { status: error.status },
    );
  }
  const message = error instanceof Error ? error.message : 'Unexpected extract error.';
  return NextResponse.json({ ok: false, error: message }, { status: 500 });
}

async function readMultipart(request: Request) {
  const form = await request.formData();
  const textValue = form.get('text');
  const text = typeof textValue === 'string' ? textValue : undefined;
  const fileValue = form.get('file');

  if (fileValue instanceof File) {
    if (fileValue.size > MAX_FILE_BYTES) {
      throw new ExtractError('The file is larger than 4 MB.', 400);
    }
    const bytes = Buffer.from(await fileValue.arrayBuffer());
    return {
      text,
      file: {
        bytes,
        mimeType: fileValue.type || 'application/octet-stream',
        filename: fileValue.name,
      },
    };
  }

  return { text };
}

async function readJson(request: Request) {
  const body = (await request.json()) as { text?: unknown };
  const text = typeof body.text === 'string' ? body.text : undefined;
  return { text };
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') ?? '';
    const input = contentType.includes('multipart/form-data')
      ? await readMultipart(request)
      : contentType.includes('application/json')
        ? await readJson(request)
        : await readMultipart(request).catch(async () => readJson(request));

    const extraction = await extractOrder(input);
    return NextResponse.json({ ok: true, extraction });
  } catch (error) {
    return errorResponse(error);
  }
}

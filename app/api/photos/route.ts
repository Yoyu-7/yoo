import { NextRequest, NextResponse } from 'next/server';
import { store, uid, today } from '../../../lib/store';

export async function GET() {
  return NextResponse.json({ ok:true, photos: store.photos });
}
export async function POST(req: NextRequest) {
  const body = await req.json();
  if (store.settings.memorialMode) return NextResponse.json({ ok:false, message:'Upload disabled in memorial mode' }, { status:403 });
  const item = {
    id: uid('photo'),
    url: body.url || `https://picsum.photos/seed/${Math.random().toString(36).slice(2,8)}/500/500`,
    date: today(),
    coord: body.coord || `W-${Math.floor(Math.random()*899)+100}`,
    memorial: false,
    text: String(body.text || '')
  };
  store.photos.unshift(item);
  return NextResponse.json({ ok:true, photo:item });
}
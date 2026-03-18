import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    ok:true,
    message:'Payment endpoint scaffold is ready. Connect your compliant third-party provider key to enable automatic membership activation.'
  });
}
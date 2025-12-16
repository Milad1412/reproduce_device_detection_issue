import { NextRequest, NextResponse, userAgent } from 'next/server'
import { cookies } from 'next/headers'

export default async function proxy(req: NextRequest) {
  const cookieStore = await cookies()
  const { device } = userAgent(req)
  const deviceType = device.type === 'mobile' || device.type === 'tablet' ? 'mobile' : 'desktop'
  cookieStore.set('deviceType', deviceType)
  console.log(device)

  return NextResponse.next()
}

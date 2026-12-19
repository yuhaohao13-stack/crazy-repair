import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase-server'
import { verifyUserToken } from '@/lib/auth'

function authUser(request) {
  const h = request.headers.get('authorization')
  if (!h || !h.startsWith('Bearer ')) return null
  return verifyUserToken(h.slice(7))
}

export async function GET(request) {
  try {
    const u = authUser(request)
    if (!u) return NextResponse.json({ error: '未登录' }, { status: 401 })
    const { data: profile } = await supabase
      .from('users')
      .select('*')
      .eq('id', u.id)
      .single()
    if (profile) delete profile.password_hash
    return NextResponse.json({ user: profile || { id: u.id, username: u.username } })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function PUT(request) {
  try {
    const u = authUser(request)
    if (!u) return NextResponse.json({ error: '未登录' }, { status: 401 })

    const body = await request.json()
    const { username, phone, wechat, address, birth_place, birth_date, bio, hobbies, gender } = body
    if (!username) return NextResponse.json({ error: '昵称不能为空' }, { status: 400 })

    const updateData = { username }
    if (phone !== undefined) updateData.phone = phone
    if (wechat !== undefined) updateData.wechat = wechat
    if (address !== undefined) updateData.address = address
    if (birth_place !== undefined) updateData.birth_place = birth_place
    if (birth_date !== undefined) updateData.birth_date = birth_date
    if (bio !== undefined) updateData.bio = bio
    if (hobbies !== undefined) updateData.hobbies = hobbies
    if (gender !== undefined) updateData.gender = gender

    const { error: updateError } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', u.id)

    if (updateError) {
      console.error('Profile update error:', updateError)
      return NextResponse.json({ error: '保存失败: ' + updateError.message }, { status: 500 })
    }
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Profile PUT error:', err)
    return NextResponse.json({ error: '修改失败，请稍后重试' }, { status: 500 })
  }
}

'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function SupabaseTest() {
  const [status, setStatus] = useState('Checking...')

  useEffect(() => {
    if (supabase) {
      setStatus('Supabase client initialized successfully (keys might be missing)')
      console.log('Supabase client:', supabase)
    } else {
      setStatus('Failed to initialize Supabase client')
    }
  }, [])

  return (
    <div className="p-10 font-sans">
      <h1 className="text-2xl font-bold mb-4">Supabase Connection Test</h1>
      <p className="mb-2">{status}</p>
      <p className="text-sm text-gray-500">
        Check browser console for client object details.
      </p>
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold text-sm mb-2">Setup Instructions:</h2>
        <ul className="list-disc pl-5 text-sm">
          <li>Open <code>.env.local</code></li>
          <li>Add <code>NEXT_PUBLIC_SUPABASE_URL</code></li>
          <li>Add <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code></li>
          <li>Restart dev server if needed</li>
        </ul>
      </div>
    </div>
  )
}

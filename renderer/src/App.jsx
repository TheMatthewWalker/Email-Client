import React from 'react'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="max-w-lg w-full p-8 bg-white rounded-lg shadow">
        <h1 className="text-2xl font-semibold mb-4">Email Client — Starter</h1>
        <p className="text-sm text-slate-600 mb-6">This is a minimal Electron + React + Tailwind starter.</p>
        <div className="space-y-3">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded">Compose</button>
          <button className="px-4 py-2 border rounded">Inbox</button>
        </div>
        <p className="mt-6 text-xs text-slate-400">Renderer can call `window.electronAPI.ping()` — check console.</p>
      </div>
    </div>
  )
}

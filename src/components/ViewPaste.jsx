import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'

const ViewPaste = () => {
  const {id}= useParams();

  const allPastes= useSelector((state) => state.paste.pastes)

  const paste = allPastes.filter((p)=> p._id === id)[0];
  return (
    <div className='mx-auto my-8 w-full max-w-5xl rounded-3xl bg-slate-50 p-6 shadow-xl shadow-slate-200'>
      <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <h1 className='text-2xl font-semibold text-slate-900'>View Paste</h1>
      </div>
      <div className='space-y-6'>
        <div>
          <label className='mb-2 block text-sm font-semibold text-slate-700'>Title</label>
          <input
            className='w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200'
            type='text'
            placeholder='Enter title here'
            value={paste?.title || ''}
            disabled
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-semibold text-slate-700'>Content</label>
          <textarea
            className='h-96 w-full rounded-3xl border border-slate-300 bg-white p-5 text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200'
            value={paste?.content || ''}
            disabled
            placeholder='Enter content here'
            rows={20}
          />
        </div>
      </div>
    </div>
  )
}

export default ViewPaste

import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react';
import { Link } from 'react-router-dom'
import { removeFromPastes } from '../redux/pasteSlice';
import { toast } from 'react-hot-toast'

const Paste = () => {

  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState('')
  const dispatch = useDispatch();

  const filteredData = pastes.filter(
    (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase()) 
  );

  function handleDelete(pasteId){
    dispatch(removeFromPastes(pasteId));
  }

  return (
    <div className='mx-auto my-8 w-full max-w-6xl space-y-6 px-4 sm:px-0'>
      <input
        className='w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200'
        type='search'
        placeholder='Search here'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className='grid gap-5'>
      {
        filteredData.length > 0 &&
        filteredData.map(
          (paste) => {

            return (
              <div className='rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200' key={paste?._id}>
                <div className='text-xl font-semibold text-slate-900'>{paste.title}</div>
                <div className='mt-3 whitespace-pre-line,break-words text-slate-700'>{paste.content}</div>
                <div className='mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                  <div className='flex flex-wrap gap-3'>
                    <Link to={`/?pasteId=${paste?._id}`}>
                      <button className='rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100'>Edit</button>
                    </Link>
                    <Link to={`/pastes/${paste?._id}`}>
                      <button className='rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100'>View</button>
                    </Link>
                    <button onClick={() => handleDelete(paste?._id)} className='rounded-full border border-red-300 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100'>Delete</button>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(paste?.content);
                        toast.success("Copied to clipboard");
                      }}
                      className='rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100'
                    >
                      Copy
                    </button>
                    <button className='rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100'>Share</button>
                  </div>
                  <div className='text-sm text-slate-500'>
                    {paste.createdAt}
                  </div>
                </div>
              </div>
            )
          }
        )
      }

    </div>
    </div>
  )
}

export default Paste

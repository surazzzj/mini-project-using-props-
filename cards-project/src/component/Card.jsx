import React from 'react'

const Card = (props) => {
  return (
    <div className=''>
      <div className='w-90 h-[440px] px-8 py-10 bg-white flex flex-col gap-8 rounded-4xl '>
        <div className='w-full flex justify-between'>
          <div className='border p-1.5 rounded-full border-gray-300'>
            <img className='h-10 w-10 object-cover rounded-full' src={props.brandLogo} alt="" />
          </div>
          <div className='flex gap-1 text-gray-500 border h-8 border-gray-300 items-center px-2 rounded-md'>
            <p className='text-sm'>Save</p>
            <i className="ri-bookmark-line text-xs"></i>
          </div>
        </div>
        <div className='h-40'>
          <div className=''>
            <p className='text-xl font-medium'>{props.company} <span className='text-gray-400 text-xs font-light'>5 days ago</span></p>
          </div>
          <h1 className='text-3xl font-medium'>{props.post}</h1>
          <div className='flex gap-2 pt-2'>
            <p className='px-2 py-2 rounded-sm text-xs bg-gray-200'>{props.tag1}</p>
            <p className='px-2 py-2 rounded-sm text-xs bg-gray-200'>{props.tag2}</p>
          </div>
        </div>
        <hr className='text-gray-300'/>
        <div className='flex justify-between '>
          <div className=''>
            <h3 className='text-2xl font-medium'>{props.pay}</h3>
            <p className='text-xs text-gray-400 '>{props.location}</p>
          </div>
          <button className='text-md px-5 rounded-md bg-slate-900 text-white'>Apply Now </button>
        </div>

      </div>
    </div>
  )
}

export default Card
import React from 'react'
import Card from './component/Card'
import jobOpenings from './assets/asset'

const App = () => {
  return (
    <div className='min-h-screen w-full bg-gray-900 p-8'>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-10 justify-items-center">
      {jobOpenings.map((job, idx) => (
          <Card key={idx} brandLogo={job.brandLogo}
            company={job.companyName}
            datePosted={job.datePosted}
            post={job.post}
            tag1={job.tag1}
            tag2={job.tag2}
            pay={job.pay}
              location={job.location} />
      ))}
      </div>
    </div>
  )
}

export default App
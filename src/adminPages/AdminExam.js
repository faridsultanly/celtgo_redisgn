import React, { Component } from 'react'
import SectionHeader from '../components/section/SectionHeader'

export class AdminExam extends Component {
  render() {
    return (
      <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4'>
        <div className='flex justify-between items-center px-[40px]'>
            <SectionHeader title="exams" />

            <div className=''>
                <button className='bg-[blue] p-[6px_12px] font-[600] text-[#fff] rounded-[8px]'>Add</button>
            </div>
        </div>

      </div>
    )
  }
}

export default AdminExam

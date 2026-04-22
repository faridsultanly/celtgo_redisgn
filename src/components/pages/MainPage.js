import React, { Component } from 'react'
import NewMainSection from '../sections/NewMainSection'
import PopularStudyDestinationSection from '../sections/PopularStudyDestinationSection'
import Footer from '../Header/Footer'
import StudyProgramsSection from '../sections/StudyProgramsSection'
import NewStSection from '../sections/NewStSection'
import GetPlan from '../sections/GetPlan'

export class MainPage extends Component {
  render() {
    return (
       <div className='mt-[80px] bg-[#F6F8FB]'>
        <NewMainSection />
        <PopularStudyDestinationSection />
        <StudyProgramsSection />
        <NewStSection />
        <GetPlan />
        <Footer />
      </div>
    )
  }
}

export default MainPage

import React, { Component } from 'react';
import Card1 from '../components/cards/Card1';
import { getStudentExamData } from '../actions/AdminAction';
import { connect } from 'react-redux';
import Header from '../components/layouts/Header';

export class AdminStudentsPage extends Component {
 
    componentDidMount(){
        this.props.getStudentExamData()
    }
 
  render() {
   const {studentUnlockExamData} = this.props;
    // console.log(studentUnlockExamData)
    return (
      <div className='flex w-full'>
        <Header />
<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 w-full" >
        <div className=" mx-auto">
          
          {/* <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Tələbələr</h1>
                <p className="text-gray-600 mt-1">Tələbə məlumatlarının idarə edilməsi</p>
              </div>
              
              <div className="flex items-center gap-4">
                <button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                  Yeni Tələbə
                </button>
                
                <button className="bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                  </svg>
                  Export
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                  <input
                    type="text"
                    placeholder="Tələbə axtar..."
                    value={searchTerm}
                    onChange={this.handleSearch}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>
              </div>
              
              <div>
                <select
                  value={filterStatus}
                  onChange={this.handleFilterChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                >
                  <option value="all">Bütün Tələbələr</option>
                  <option value="active">Aktiv</option>
                  <option value="inactive">Qeyri-aktiv</option>
                </select>
              </div>
            </div>
            
          </div> */}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">

            {studentUnlockExamData?.map((data,i)=>{
                return(
                    <Card1
                      key={i}
                      first_name={data?.student?.first_name[0]}
                      last_name={data?.student?.last_name[0]}
                      full_name={data?.student?.full_name}
                      email={data?.student?.email}
                      phone_number={data?.student?.phone_number}
                      student_level={data?.student_level}
                      date={data?.created_at}


                      // Beginner scores
                      beginner_listening_score={data?.beginner_listening_score}
                      beginner_reading_score={data?.beginner_reading_score}
                      beginner_speaking_score={data?.beginner_speaking_score}
                      beginner_writing_score={data?.beginner_writing_score}
                      // Middle scores
                      middle_listening_score={data?.middle_listening_score}
                      middle_reading_score={data?.middle_reading_score}
                      middle_speaking_score={data?.middle_speaking_score}
                      middle_writing_score={data?.middle_writing_score}
                      // Advanced scores
                      advanced_listening_score={data?.advanced_listening_score}
                      advanced_reading_score={data?.advanced_reading_score}
                      advanced_speaking_score={data?.advanced_speaking_score}
                      advanced_writing_score={data?.advanced_writing_score}
                    />

                )
            })

            }
            
          </div>
          
          {/* Pagination */}
          {/* {totalPages > 1 && (
            <div className="mt-8 flex justify-center">
              <div className="bg-white rounded-lg shadow p-4 flex items-center space-x-2">
                <button
                  onClick={() => this.handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                  </svg>
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => this.handlePageChange(page)}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                
                <button
                  onClick={() => this.handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>
          )} */}
          
          {/* Boş məlumat mesajı
          {paginatedStudents.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl shadow">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <h3 className="text-lg font-medium text-gray-800 mb-2">Tələbə tapılmadı</h3>
              <p className="text-gray-600">Axtarış kriteriyalarınıza uyğun tələbə tapılmadı.</p>
            </div>
          )} */}
        </div>
      </div>
      </div>
      
    );
  }
}

const mapStateProps = (state) => ({
    studentUnlockExamData: state.Data.studentUnlockExamData
})

const mapDispatchToProps = {getStudentExamData}

export default connect(mapStateProps, mapDispatchToProps)(AdminStudentsPage);
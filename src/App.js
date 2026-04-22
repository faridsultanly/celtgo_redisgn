import React from 'react'
import HeaderNew from './components/Header/HeaderNew'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import MainPage from './components/pages/MainPage'

export default function App() {
  return (
    <div>
      <div className='pt-[0.1px]'>
        <HeaderNew />

        <Routes>
          <Route path="/" element={<MainPage />} />

        </Routes>
      </div>
    </div>
  )
}

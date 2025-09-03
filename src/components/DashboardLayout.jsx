import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import MainContent from './MainContent'

export default function DashboardLayout() {
  return (
    <div className="flex h-screen bg-dark-bg overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <MainContent />
      </div>
    </div>
  )
}
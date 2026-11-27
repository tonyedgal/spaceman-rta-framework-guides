import React from 'react'
import { Route, Routes } from 'react-router'

import BackgroundPattern from './components/BackgroundPattern'
import GuideNotes from './components/GuideNotes'
import NavBar from './components/NavBar'
import ThemeSection from './components/ThemeSection'
import CardsPage from './pages/Cards'
import HookPage from './pages/Hook'

export default function App(): React.JSX.Element {
  return (
    <>
      <NavBar />
      <main className='relative min-h-screen w-full'>
        <div className='relative grid min-h-screen grid-cols-[1rem_minmax(0,1fr)_1rem] sm:grid-cols-[2.5rem_minmax(0,1fr)_2.5rem]'>
          <div className='relative col-start-2 h-full w-full'>
            <BackgroundPattern />
            <div className='w-full gap-6'>
              <Routes>
                <Route index element={<ThemeSection />} />
                <Route path='hook' element={<HookPage />} />
                <Route path='cards' element={<CardsPage />} />
                <Route path='*' element={<ThemeSection />} />
              </Routes>
            </div>
            <GuideNotes />
          </div>

          <div className='border-border relative -right-px col-start-1 row-span-full row-start-1 border-x bg-[image:repeating-linear-gradient(315deg,var(--border)_0,var(--border)_1px,transparent_0,transparent_50%)] bg-[size:10px_10px]' />
          <div className='border-border relative -left-px col-start-3 row-span-full row-start-1 border-x bg-[image:repeating-linear-gradient(315deg,var(--border)_0,var(--border)_1px,transparent_0,transparent_50%)] bg-[size:10px_10px]' />
        </div>
      </main>
    </>
  )
}

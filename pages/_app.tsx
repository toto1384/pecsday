import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { CSSTransition, TransitionGroup } from "react-transition-group"
import { SkillsContext, skillsStorageKey, SnackBar, SnackBarContext, SnackBarItem } from '../components/globals'
import { useEffect, useState } from 'react'
import { NextPage } from 'next'
import { v4 } from 'uuid'

function MyApp({ Component, pageProps }: AppProps) {

  const [snackBars, setSnackBars] = useState<SnackBarItem[]>([])

  const [skills, setSkillsRaw] = useState<string[]>([])

  // sessionStorage only exists in the browser, so read it after mount
  useEffect(() => {
    try {
      setSkillsRaw(JSON.parse(sessionStorage.getItem(skillsStorageKey) ?? '[]'))
    } catch { }
  }, [])

  const setSkills = (newSkills: string[]) => {
    setSkillsRaw(newSkills)
    try { sessionStorage.setItem(skillsStorageKey, JSON.stringify(newSkills)) } catch { }
  }

  return <>
      <SkillsContext.Provider value={{ skills, setSkills }}>
        <SnackBarContext.Provider value={{
          items: snackBars, createSnackbar: (i) => {
            if (!i.id) i.id = v4()
            if (i.duration == undefined) i.duration = 8000
            let previous = snackBars
            if (snackBars.length > 3) previous = previous.slice(0, 3)
            setSnackBars(prev => [...previous, i])
          }
        }}>
          <AppNested Component={Component} pageProps={pageProps} setSnackBars={setSnackBars} snackBars={snackBars} />

        </SnackBarContext.Provider>
      </SkillsContext.Provider>
  </>



}




function AppNested({ Component, snackBars, setSnackBars, pageProps }: { Component: NextPage, snackBars: SnackBarItem[], setSnackBars: (s: any) => void, pageProps: any }) {



  return <>
    <Component {...pageProps} />
    <TransitionGroup className="fixed left-0 bottom-0 m-3 z-[99]">
      {snackBars.map(i => <CSSTransition
        key={i.id}
        timeout={150}
        classNames="snackbar"
      >
        <SnackBar key={i.id} item={i} removeItem={() => {
          setSnackBars((prev: any) => prev.filter((item: any) => i != item))
        }} /></CSSTransition>)}
    </TransitionGroup>
  </>
}

export default MyApp


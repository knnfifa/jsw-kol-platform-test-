import { BrowserRouter, Navigate , Route , Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisPage from './pages/RegisPage'
import { useState } from 'react'

function App(){
  const[language , setLanguage] = useState<'en' | 'th'>('en')
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/login" 
               element={
               <LoginPage
                language={language}
                setLanguage={setLanguage}
                />
               }
              />



        <Route path="/register" 
              element={
              <RegisPage 
                language={language}
                setLanguage={setLanguage}
              />
             } 
            />


        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
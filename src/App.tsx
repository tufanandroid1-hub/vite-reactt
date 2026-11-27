import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">
          <img src={viteLogo} className="logo" alt="شعار Vite" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img src={reactLogo} className="logo react" alt="شعار React" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          العدد هو {count.toLocaleString('ar-EG')}
        </button>
        <p>
          عدّل الملف <code dir="ltr">src/App.tsx</code> واحفظه لتجربة التحديث الفوري (HMR)
        </p>
      </div>
      <p className="read-the-docs">
        انقر على شعاري Vite و React لمعرفة المزيد
      </p>
    </>
  )
}

export default App

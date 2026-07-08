import { useState } from 'react'
import './App.css'
import CollaborationPage from './components/page/Page.jsx';

function App() {
   const [count, setCount] = useState(0)
  return (
    <div className="App">
      <CollaborationPage/>
    </div>
  );
}

export default App

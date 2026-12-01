import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index3.css'
// //import './App.css'
// // import App from './App.jsx';
// import { ShowList2 } from './ShowList2.jsx';
// import { RfDemo } from './RfDemo.jsx';
import { Footer } from './Footer.jsx';
import { Header } from './Header.jsx';
import { Notes } from './Notes.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header></Header>
    <Notes />
    <Footer></Footer>
  </StrictMode>,
);
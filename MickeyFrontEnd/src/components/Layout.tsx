import React, { useEffect, useRef, useState } from 'react'

import Header from './components/Header'
import Footer from './components/Footer'
import MickeyLogo from './components/MickeyLogo'
import MickeyMouse from '../assets/Images/MickeyMouse.png'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export interface Message {
  role: string;
  text: string;
}
const Layout = () => {
  const [inputValue, setInputValue] = useState<Message[]>([]);
  const [chat, setChat] = useState(false)
  const navigate = useNavigate()

  const askMickey = async (question: string) => {
    // console.log('question',question);
    try {
      const response = await axios.post('http://localhost:5000/ask', {
        question: question,
      });
      console.log('Answer from API:', response.data.answer);
      setInputValue(prev => [...prev, { role: 'model', text: response.data.answer }]);
      return response.data.answer;
    } catch (error) {
      console.error('Error calling the Mickey Mouse API:', error);
      return 'Sorry, something went wrong.';
    }
  };
const chatEndRef = useRef<HTMLDivElement | null>(null); 

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [inputValue]);
  return (
    <div style={{ height: '100vh', position: 'relative' }} className="chat-container">
      {chat ? (
        // Scrollable chat area, leaves 400px at bottom for Footer
        <div
          style={{
            height: 'calc(100vh - 200px)',
            overflowY: 'auto',
            padding: '1rem',
            marginLeft:'0px'
          }}
          className="no-scrollbar"
        >
          {inputValue.map((chat, index) => (
            <div>
              {chat.role === 'model'? 
              <div style={{display:'flex', alignItems:'center'}}>
              <img src={MickeyMouse} className='Mickey-head-logo' alt="mickeyImage" height={'40px'} width={'40px'} style={{marginRight:'10px'}}/>
            <div
              key={index}
              style={{ marginBottom: '20px' }}
              className={'bot-message'}
            >
              <p style={{ width: '18rem' }}>{chat.text}</p> 
            </div>
            </div>
              : 
              <div
              key={index}
              style={{ marginBottom: '20px' }}
              className={'input-message'}
            >
              <p style={{ width: '100px' }}>{chat.text}</p> 
            </div>}
            
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
      ) : (
        <div style={{ height: 'calc(100vh - 400px)' }}>
          <Header />
          <MickeyLogo />
        </div>
      )}

      {/* Footer fixed to bottom */}
      
        <Footer
          inputValue={inputValue}
          setInputValue={setInputValue}
          setChat={setChat}
          askMickey={askMickey}
        />
        <button onClick={()=> navigate('/interactive-video')}> interactive video</button>
    </div>

  )
}

export default Layout
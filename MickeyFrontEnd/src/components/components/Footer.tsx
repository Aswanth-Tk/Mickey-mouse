import React, { useRef, useState } from 'react'
import { FaArrowUp } from "react-icons/fa";
import { Message } from '../Layout';

interface FooterProps {
  inputValue:Message[];
   setInputValue: React.Dispatch<React.SetStateAction<Message[]>>
   setChat: React.Dispatch<React.SetStateAction<boolean>>;
   askMickey: (history: any) => void;
}

const Footer:React.FC<FooterProps> = ({inputValue, setInputValue, setChat, askMickey}) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const handleSubmit = (e:any) => {
    e.preventDefault(); 
    // console.log('Submitted:', inputValue);
    if (inputRef.current) {
      const userMessage = inputRef.current.value.trim();
      if (!userMessage) return
      inputRef.current.value = '';
      // console.log('userMessage', userMessage);
      setInputValue(prev => [...prev, { role: 'user', text: userMessage }]);
      askMickey(userMessage)
    }
    setChat(true)
  };
  return (
    <div className='form-input'  style={{
      position: 'fixed',
      bottom: '100px',
      left: '600px',
      padding: '10px',
      zIndex: 1000, 
    }}>
    <form onSubmit={handleSubmit} className='form' 
  >
      <input 
      ref ={inputRef}
        className="input"
        type="text"
        placeholder="Ask Me Something..."
        style={{
          maxHeight: '150px', 
          overflow: 'auto',
        }}
      />
      <button className='submitButton' type="submit">
        <FaArrowUp  height={'75px'} fontSize={'25px'}/>
      </button>
    </form>
    
    </div>
  )
}

export default Footer
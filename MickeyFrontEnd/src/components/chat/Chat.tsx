import React from 'react'
import { Button, Card } from 'react-bootstrap'
import { Message } from '../Layout'

interface ChatProps {
  chat:Message
}

const Chat:React.FC<ChatProps> = ({chat}) => {
  return (
    <div style={{marginBottom:'20px'}} className={`${chat.role==='model'? 'bot':'input'}-message`} >
      <p  style={{width:'18rem'}}>{chat.text}</p>
    </div>
  )
}

export default Chat
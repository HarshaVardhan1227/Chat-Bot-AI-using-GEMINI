import { useState } from 'react'
import axios from 'axios';
import './App.css'

function App() {
  const [userInput, setUserInput] = useState("");
  const [apiResponse, setApiResponse] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const onChangeUserInput=(event)=>{
    setUserInput(event.target.value);
  }
  const getResponse = async () => {
    setApiResponse("Loading...")
      const response = await axios({
        method: 'post',
        url: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': 'AIzaSyDWMQYlA14YBlCK-_i66swn3QGMMXIWq98'
        },
        data: {
          contents: [
              {
                parts: [
                  {
                    text: userInput
                  }
                ]
              }
          ]
        }
      })
      setApiResponse(response['data']['candidates'][0]['content']['parts'][0]['text']);
      setChatHistory(prev=>[...prev, {user: userInput, bot: response['data']['candidates'][0]['content']['parts'][0]['text']}]);
      setUserInput("");
     }
  return (
    <div className='container'>

    <h1 className='heading'>Query Bot</h1>
    <ul className='Response_field'>
      {chatHistory.map((chat, index)=>(
        <div key={index}>
          <div className='boxes'>
          <li className='user_input'>{chat.user}</li>
          </div>
          <div className="response-boxes">
          <pre className='response'>{chat.bot}</pre>
          </div>
        </div>
      ))}
    </ul>
    
    <div className='input_field'>
      <input className='input-box' value={userInput} onChange={onChangeUserInput} placeholder="Type your query here..."/>
      <br />
      <button onClick={getResponse}>Get Your Query Response</button>
    </div>
      
    </div>
  )
}

export default App

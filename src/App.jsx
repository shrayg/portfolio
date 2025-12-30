import { useState, useRef, useEffect } from 'react'
import './index.css'
import TerminalInput from './components/TerminalInput'
import TerminalOutput from './components/TerminalOutput'
import ImagePreview from './components/ImagePreview'
import ExpandableText from './components/ExpandableText'

function App() {
  const [outputs, setOutputs] = useState([
    { type: 'text', content: 'Welcome to my Portfolio Terminal' },
    { type: 'text', content: 'Type a number or command to navigate:' },
    { type: 'text', content: '1. About Me' },
    { type: 'text', content: '2. Projects' },
    { type: 'text', content: '3. Skills' },
    { type: 'text', content: '4. Contact' },
    { type: 'text', content: '5. Socials' },
    { type: 'text', content: '' },
  ])
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight)
  }, [outputs])

  const handleCommand = (command) => {
    const cmd = command.toLowerCase().trim()
    
    // Add user input to output
    setOutputs(prev => [...prev, { type: 'input', content: `user@shraygupta.com $ ${command}` }])

    // Handle navigation commands
    if (cmd === '1' || cmd === 'about') {
      setOutputs(prev => [...prev, 
        { type: 'text', content: '=== ABOUT ME ===' },
        { type: 'text', content: 'I am a developer passionate about creating innovative solutions.' },
        { type: 'text', content: 'Background: ' },
        { type: 'expandable', preview: 'I have been coding for X years...', fullText: 'I have been coding for X years, specializing in web development, mobile apps, and cloud technologies. I love solving complex problems and building user-friendly applications that make a difference.' },
        { type: 'text', content: '' },
        { type: 'text', content: 'Type "back" to return to main menu.' },
        { type: 'text', content: '' },
      ])
    } else if (cmd === '2' || cmd === 'projects') {
      setOutputs(prev => [...prev,
        { type: 'text', content: '=== PROJECTS ===' },
        { type: 'text', content: 'Project 1: Example Project' },
        { type: 'text', content: '  Description: A cool project I built' },
        { type: 'text', content: '  Screenshot: ' },
        { type: 'image', src: '/chungmas.png', alt: 'Project Screenshot' },
        { type: 'text', content: '  Details: ' },
        { type: 'expandable', preview: 'Built with React and Node.js...', fullText: 'Built with React and Node.js. This project demonstrates my skills in full-stack development, including authentication, database management, and API integration. It features a modern UI and responsive design.' },
        { type: 'text', content: '  Link: ' },
        { type: 'link', content: 'https://example.com', text: 'View Project' },
        { type: 'text', content: '' },
        { type: 'text', content: 'Type "back" to return to main menu.' },
        { type: 'text', content: '' },
      ])
    } else if (cmd === '3' || cmd === 'skills') {
      setOutputs(prev => [...prev,
        { type: 'text', content: '=== SKILLS ===' },
        { type: 'text', content: 'Programming Languages: JavaScript, Python, React' },
        { type: 'text', content: 'Frameworks: React, Node.js, Express' },
        { type: 'text', content: 'Tools: Git, Docker, AWS' },
        { type: 'text', content: '' },
        { type: 'text', content: 'Type "back" to return to main menu.' },
        { type: 'text', content: '' },
      ])
    } else if (cmd === '4' || cmd === 'contact') {
      setOutputs(prev => [...prev,
        { type: 'text', content: '=== CONTACT ===' },
        { type: 'text', content: 'Email: your.email@example.com' },
        { type: 'text', content: 'GitHub: ' },
        { type: 'link', content: 'https://github.com/yourusername', text: 'github.com/yourusername' },
        { type: 'text', content: '' },
        { type: 'text', content: 'Type "back" to return to main menu.' },
        { type: 'text', content: '' },
      ])
    } else if (cmd === '5' || cmd === 'socials') {
      setOutputs(prev => [...prev,
        { type: 'text', content: '=== SOCIALS ===' },
        { type: 'text', content: 'Twitter | X: ' },
        { type: 'link', content: 'https://x.com/bigchungmassol', text: 'x.com/bigchungmassol' },
        { type: 'text', content: 'Telegram: ' },
        { type: 'link', content: 'https://t.me/+Ra6piANLBmhhZGQ5', text: 'Telegram Channel' },
        { type: 'text', content: 'TikTok: ' },
        { type: 'link', content: 'https://www.tiktok.com/@bigchungmassol?_t=8s4snFSimVS&_r=1', text: '@bigchungmassol' },
        { type: 'text', content: 'Instagram: ' },
        { type: 'link', content: 'https://www.instagram.com/bigchungmassol?igsh=aXdoMjRzZXk4amMz', text: '@bigchungmassol' },
        { type: 'text', content: '' },
        { type: 'text', content: 'Type "back" to return to main menu.' },
        { type: 'text', content: '' },
      ])
    } else if (cmd === 'back' || cmd === 'menu' || cmd === 'home') {
      setOutputs(prev => [...prev,
        { type: 'text', content: '=== MAIN MENU ===' },
        { type: 'text', content: 'Type a number or command to navigate:' },
        { type: 'text', content: '1. About Me' },
        { type: 'text', content: '2. Projects' },
        { type: 'text', content: '3. Skills' },
        { type: 'text', content: '4. Contact' },
        { type: 'text', content: '5. Socials' },
        { type: 'text', content: '' },
      ])
    } else if (cmd === 'help' || cmd === '?') {
      setOutputs(prev => [...prev,
        { type: 'text', content: '=== HELP ===' },
        { type: 'text', content: 'Commands:' },
        { type: 'text', content: '  - Type numbers (1-5) or section names to navigate' },
        { type: 'text', content: '  - Type "back" or "menu" to return to main menu' },
        { type: 'text', content: '  - Type "help" for this message' },
        { type: 'text', content: '  - Type "clear" to clear the terminal' },
        { type: 'text', content: '' },
      ])
    } else if (cmd === 'clear') {
      setOutputs([
        { type: 'text', content: 'Terminal cleared.' },
        { type: 'text', content: '' },
        { type: 'text', content: 'Type a number or command to navigate:' },
        { type: 'text', content: '1. About Me' },
        { type: 'text', content: '2. Projects' },
        { type: 'text', content: '3. Skills' },
        { type: 'text', content: '4. Contact' },
        { type: 'text', content: '5. Socials' },
        { type: 'text', content: '' },
      ])
    } else {
      setOutputs(prev => [...prev,
        { type: 'text', content: `Unknown command: ${command}` },
        { type: 'text', content: 'Type "help" for available commands.' },
        { type: 'text', content: '' },
      ])
    }
  }

  const renderOutput = (output, index) => {
    if (output.type === 'input') {
      return (
        <div key={index} className="font-chungus text-base font-bold text-left text-bright-green mb-1">
          {output.content}
        </div>
      )
    } else if (output.type === 'link') {
      return (
        <div key={index} className="font-chungus text-base text-left text-bright-green mb-1">
          <a
            href={output.content}
            target="_blank"
            rel="noopener noreferrer"
            className="text-bright-green hover:text-white transition-colors duration-200 no-underline"
            title={output.content}
          >
            {output.text || output.content}
          </a>
        </div>
      )
    } else if (output.type === 'image') {
      return (
        <div key={index} className="font-chungus text-base text-left text-bright-green mb-1">
          <ImagePreview src={output.src} alt={output.alt} />
        </div>
      )
    } else if (output.type === 'expandable') {
      return (
        <div key={index} className="font-chungus text-base text-left text-bright-green mb-1">
          <ExpandableText preview={output.preview} fullText={output.fullText} />
        </div>
      )
    } else {
      return (
        <div key={index} className="font-chungus text-base text-left text-bright-green mb-1">
          {output.content}
        </div>
      )
    }
  }

  return (
    <div 
      className="h-screen overflow-hidden bg-cover bg-fixed bg-no-repeat"
      style={{
        backgroundImage: "url('/chungmasbg2.png')"
      }}
    >
      <div className="h-full w-full flex items-center justify-center px-[20%] py-[12%]">
        {/* Terminal Window Box */}
        <div className="w-full h-full flex flex-col overflow-hidden">
          {/* Scrollable Terminal Output */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto mb-4 pr-2"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#00FF41 transparent'
            }}
          >
            <div className="space-y-1">
              {outputs.map((output, index) => renderOutput(output, index))}
            </div>
          </div>
          
          {/* Terminal Input */}
          <TerminalInput onCommand={handleCommand} />
        </div>
      </div>
    </div>
  )
}

export default App


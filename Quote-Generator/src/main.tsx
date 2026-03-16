import { createRoot } from 'react-dom/client'
import React, { createElement } from 'react'

const text: React.ReactElement = 
  <div className = "container">
    <p>I am a paragraph.</p>
       {/* comment */}
    <p>I am a paragraph too.</p>
  </div>
;

const element1 = createElement("h1", null, "Hello from create Element Function!")

const element2 = document.createElement("h1")
element2.textContent = "Hello from create the Document Object !"

createRoot(document.getElementById('root')!).render([text, element1])

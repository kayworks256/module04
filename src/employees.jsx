import React from 'react'
import { createRoot } from 'react-dom/client'
import EmployeeList from './EmployeeList.jsx'

const contentNode = document.getElementById('content')
const root = createRoot(contentNode)

root.render(
    <React.StrictMode>
        <EmployeeList />
    </React.StrictMode>
)
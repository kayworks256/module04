import React from 'react'
import EmployeeFilter from './EmployeeFilter.jsx'
import EmployeeAdd from './EmployeeAdd.jsx'

function EmployeeRow({ employee, deleteEmployee }) {
    const handleDeleteClick = () => {
        deleteEmployee(employee._id)
    }

    return (
        <tr>
        <td>{employee.name}</td>
        <td>{employee.extension}</td>
        <td>{employee.email}</td>
        <td>{employee.title}</td>
        <td>{employee.dateHired.toDateString()}</td>
        <td>{employee.currentlyEmployed ? 'Yes' : 'No'}</td>
        <td>
            <button onClick={handleDeleteClick}>DELETE</button>
        </td>
        </tr>
    )
}

function EmployeeTable({ employees, deleteEmployee }) {
    const employeeRows = employees.map(employee => (
        <EmployeeRow
        key={employee._id}
        employee={employee}
        deleteEmployee={deleteEmployee}
        />
    ))

    return (
        <table className="bordered-table">
        <thead>
            <tr>
            <th>Name</th>
            <th>Extension</th>
            <th>Email</th>
            <th>Title</th>
            <th>Date Hired</th>
            <th>Currently Employed?</th>
            <th></th>
            </tr>
        </thead>
        <tbody>{employeeRows}</tbody>
        </table>
    )
}

export default class EmployeeList extends React.Component {
    constructor(props) {
        super(props)
        this.state = { employees: [] }
    }

    componentDidMount() {
        this.loadData()
    }

    loadData = async () => {
        try {
        const response = await fetch('/api/employees')
        const data = await response.json()
        console.log('Total count of employees:', data.count)

        const employees = data.employees.map(employee => ({
            ...employee,
            dateHired: new Date(employee.dateHired),
        }))

        this.setState({ employees })
        } catch (err) {
        console.error(err)
        }
    }

    createEmployee = async employee => {
        try {
        const response = await fetch('/api/employees', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(employee),
        })
        const result = await response.json()

        const newEmployee = {
            ...result.employee,
            dateHired: new Date(result.employee.dateHired),
        }

        const employees = this.state.employees.concat(newEmployee)
        this.setState({ employees })
        console.log('Total count of employees:', employees.length)
        } catch (err) {
        console.error(err)
        }
    }

    deleteEmployee = async id => {
        try {
        const response = await fetch(`/api/employees/${id}`, {
            method: 'DELETE',
        })
        if (!response.ok) {
            console.log('Failed to delete employee.')
            return
        }
        this.loadData()
        } catch (err) {
        console.error(err)
        }
    }

    render() {
        const { employees } = this.state

        return (
        <React.Fragment>
            <h1>Employee Management Application</h1>
            <EmployeeFilter />
            <hr />
            <EmployeeTable
            employees={employees}
            deleteEmployee={this.deleteEmployee}
            />
            <hr />
            <EmployeeAdd createEmployee={this.createEmployee} />
        </React.Fragment>
        )
    }
}

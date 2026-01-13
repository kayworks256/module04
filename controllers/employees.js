import Employee from '../models/employee.js'

const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find({})
        res.status(200).json({ employees, count: employees.length })
    } catch (err) {
        res.status(500).json ({ msg:err })
    }
}

// const getEmployee = async (req, res) => {
//     try {
//         let (id:employeeId) = req.params
//         const employee = await Employee.findOne ({ _id: employeeId })
//         if (!employeeId) {
//             return res.status(404).json({ msg: `No employee with ID ${employeeId} found.` })
//         }
//     } catch (err) {
//         res.status(500).json ({ msg:err })
//     }
// }
const getEmployee = async (req, res) => {
    try {
        const { id: employeeId } = req.params

        const employee = await Employee.findOne({ _id: employeeId })

        if (!employee) {
        return res.status(404).json({ msg: `No employee with ID ${employeeId} found.` })
        }

        res.status(200).json({ employee })
    } catch (err) {
        res.status(500).json({ msg: err.message || 'Server error' })
    }
}


const createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body)
        // res.status(201).json({msg: 'Employee added successfully'})
        res.status(201).json({ employee })

    } catch (err) {
        res.status(500).json ({ msg: err })
    }
    
}

const updateEmployee = (req, res) => {
    res.send('Update an existing employee')
}

const deleteEmployee = async (req, res) => {
    try {
        const { id: employeeId } = req.params
        const result = await Employee.findByIdAndDelete(employeeId)

        if (!result) {
        return res
            .status(404)
            .json({ msg: `No employee with ID ${employeeId} found.` })
        }

        return res.sendStatus(204) // 204 No Content
    } catch (err) {
        console.error(err)
        return res
        .status(500)
        .json({ msg: err.message || 'Server error' })
    }
}


export {
    getAllEmployees,
    getEmployee,
    createEmployee,
    updateEmployee,
    deleteEmployee
}
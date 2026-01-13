import mongoose from 'mongoose'

const EmployeeSchmema = new mongoose.Schema ({
    // name: String,
    // extension: Number,
    // email:String,
    // title: String,
    // dateHired: { type: Date, default: Date.now },
    // currentlyEmployed: Boolean
    name: {
        type: String, 
        required: [true, 'Name required']
    },
    extension: {
        type: Number,
        required: [true, 'Extension required']
    },
    email: {
        type: String, 
        required: [true, 'Email required']
    },
    title: {
        type: String, 
        required: [true, 'Title required']
    },
    dateHired: { 
        type: Date, 
        default: Date.now 
    },
    currentlyEmployed: {
        type: Boolean, 
        default: true
    }
})

// export default EmployeesSchema
export default mongoose.model('Employee', EmployeeSchmema)
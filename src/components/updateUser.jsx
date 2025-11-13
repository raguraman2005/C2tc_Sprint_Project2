import { Link, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
function UpdateStduent() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [role, setRole] = useState('')
    const [contactNumber, setContactNumber] = useState('')
    const [status, setStatus] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState({})
    const newErrors = {}
    const { id } = useParams()
    const navigate = useNavigate();
    const [userId, setUserId] = useState(id)
    useEffect(() => {
        axios.get(`http://localhost:8080/user/${id}`).then((response) => {
            setName(response.data.username)
            setEmail(response.data.email)
            setRole(response.data.role)
            setContactNumber(response.data.contactNumber)
            setPassword(response.data.password)
            setStatus(response.data.active)
            console.log(response)
        }).catch((err) => { console.log(err) })
    }, [])
    const updateStduent = () => {
        if (!name) {
            newErrors.name = true
        }
        else {
            newErrors.name = false
        }
        if (!email) {
            newErrors.email = true
        }
        else {
            newErrors.email = false
        }
        if (!role) {
            newErrors.role = true
        }
        else {
            newErrors.role = false
        }
        if (!contactNumber) {
            newErrors.contactNumber = true
        }
        else {
            newErrors.contactNumber = false
        }
        if (!status) {
            newErrors.status = true
        }
        else {
            newErrors.status = false
        }
        if (!password) {
            newErrors.password = true
        }
        else {
            newErrors.password = false
        }
        if(!newErrors.name && !newErrors.email && !newErrors.role && !newErrors.contactNumber && !newErrors.status && !newErrors.password){
            console.log('true')
            axios.put(`http://localhost:8080/user/${id}`,
         {username:name,
  password,
  email,
  contactNumber,
  role,
  active:status
            }).then((response) => {
                console.log(response.data)
                alert('User updated successfully')
                navigate('/')
            }).catch((err) => { console.log(err) })
        }
        setError(newErrors)
    }
    return (
        <div className="bg-[#e0e4fd] justify-center flex flex-row ">
            <form className="flex flex-col  justify-center p-[20px] w-[500px] text-center bg-white my-10 rounded-md">
                <h3 className="text-[27px] uppercase font-bold text-[#3f51b5] mb-3">Update User</h3>
                <input type='text' placeholder="User ID" className="mb-3 p-2  focus:outline-none border-2 border-[#6793e0] rounded-md focus:border-[#0008c5]" value={userId} readOnly />
                <input type='text' placeholder="Student Name" className={`mb-3 p-2  focus:outline-none border-2 ${error.name ? 'border-red-700' : 'border-[#6793e0]'} rounded-md focus:border-[#0008c5]`} value={name} onChange={(e) => setName(e.target.value)} />
                <input type="text" placeholder="Email Address" className={`mb-3 p-2  focus:outline-none border-2 ${error.email ? 'border-red-700' : 'border-[#6793e0]'} rounded-md focus:border-[#0008c5]`} value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" className={`mb-3 p-2  focus:outline-none border-2 ${error.password ? 'border-red-700' : 'border-[#6793e0]'} rounded-md focus:border-[#0008c5]`} value={password} onChange={(e) => setPassword(e.target.value)} />
                <input type="text" placeholder="Role" className={`mb-3 p-2  focus:outline-none border-2 ${error.role ? 'border-red-700' : 'border-[#6793e0]'} rounded-md focus:border-[#0008c5]`} value={role} onChange={(e) => setRole(e.target.value)} />
                <input type='number' placeholder="Phone number" className={`mb-3 p-2  focus:outline-none border-2 ${error.contactNumber ? 'border-red-700' : 'border-[#6793e0]'} rounded-md focus:border-[#0008c5]`} value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} />
                <input type="text" placeholder="Status" className={`mb-3 p-2  focus:outline-none border-2 ${error.status ? 'border-red-700' : 'border-[#6793e0]'} rounded-md focus:border-[#0008c5]`} value={status} onChange={(e) => setStatus(e.target.value)} />
                <div className="text-center">
                    <Link to='/'> <button type="button" className="bg-red-500 py-2 px-4 text-[20px] font-semibold rounded-[4px] uppercase mt-3 mr-5 text-white hover:ring-blue-400 hoverbtn-shadows  hover:bg-[#f96060]">Cancel ✖️</button></Link>
                    <button type="button" className=" bg-[#0052d7] py-2 px-4 text-[20px] font-semibold rounded-[4px] uppercase mt-3 text-white hover:ring-blue-400 hoverbtn-shadows  hover:bg-blue-500" onClick={updateStduent}>Update ✏️</button>
                </div>
            </form>
        </div>
    );
}
export default UpdateStduent;
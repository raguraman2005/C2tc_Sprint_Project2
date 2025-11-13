import { Link } from "react-router-dom";
import axios from 'axios'
import { useEffect, useState } from "react";
function ListUser() {
    const [userList, setUserList] = useState([]);
    useEffect(() => {
        axios.get('http://localhost:8080/user').then((response) => {
            console.log(response.data)
            setUserList(response.data)
        }).catch((error) => {
            console.log(error)
        })
    }, [])
    const deleteStudent = (id) => {
        console.log(id, '--------------')
        axios.delete(`http://localhost:8080/user/${id}`).then((response) => {
            console.log('Deleted data', response.data)
            alert('User data deleted')
            setUserList(userList.filter((user) => user.userId !== id));
        }).catch((error) => { console.log(error) })
    }
    return (
        <div className="bg-[#e0e4fd] px-[30px] text-center py-10">
            <h1 className="font-bold text-[27px] uppercase text-[#f04444] mb-2">User Records 📖</h1>
            <div className="grid grid-cols-3 gap-5 text-left py-5">
                {userList.map((item) => (
                    <div className=" rounded-md p-4 font-semibold text-[20px] bg-[#0085ff] cursor-pointer translate hover:translate-y-[-10px] duration-1000 hover-shadows  hover:bg-[#5bb3fa]  ">
                        <h2>Name: <span className="font-medium text-[18px]">{item.username}</span></h2>
                        <h3 >Id: <span className="font-medium text-[18px]">{item.userId}</span></h3>
                        <h4>Email: <span className="font-medium text-[18px]">{item.email}</span></h4>
                        <h4>Role: <span className="font-medium text-[18px]">{item.role}</span></h4>
                        <h4>ContactNumber: <span className="font-medium text-[18px]">{item.contactNumber}</span></h4>
                        <h4>Status: <span className="font-medium text-[18px]">{item.active?'True':'False'}</span></h4>
                        <div className="mt-3">
                            <Link to={`/update/${item.userId}`}><button type="button" className="bg-[#ded056] uppercase font-medium text-[17px] px-5 rounded-md hoverbtn-shadows text-white mr-5 py-1 hover:bg-yellow-500 ">Edit ✏️</button></Link>
                            <button type="button" className="bg-[#ef4646] uppercase font-medium text-[17px] px-5 rounded-md hoverbtn-shadows text-white py-1 hover:bg-red-600" onClick={() => { deleteStudent(item.userId) }}>Delete ✖️</button>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
}
export default ListUser
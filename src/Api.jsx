import { useEffect, useState } from "react"

function Api() {
    const [user, setUser] = useState([])
    useEffect(()=>{
        cargarDatos()
    },[])
    const cargarDatos=()=>{
        console.log("cargar datos")
        //estructura fetch
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res=>res.json())
        .then(data=>{
            setUser(data)
        })
    }

    return (
    <div>
        <h1>Listasdo de usuarios</h1>
        <table>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Nombre</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Direccion</th>
                </tr>
            </thead>
            <tbody>
                {user.map((u)=>
                <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.name}</td>
                    <td>{u.username}</td>
                    <td>{u.email}</td>
                    <td>{u.address.street}</td>
                </tr>
                )}
            </tbody>
        </table>
    </div>
    )
}

export default Api
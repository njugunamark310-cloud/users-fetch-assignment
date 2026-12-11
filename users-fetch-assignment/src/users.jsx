import { useState, useEffect } from "react";
function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("")
    useEffect(() => {
         fetch("https://jsonplaceholder.typicode.com/users");
    }, []);
    return (
        <div>
            <h1>Users List</h1>
        </div>
    );

}

export default Users;
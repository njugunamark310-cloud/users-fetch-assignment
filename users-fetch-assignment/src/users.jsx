import { useState, useEffect } from "react";
import "./Users.css";
function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("")
    useEffect(() => {
         fetch("https://jsonplaceholder.typicode.com/users")
             .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }
                return response.json();
             })
        .then((data) => {
            setUsers(data);
            setLoading(false);
            
        })
        .catch((error) => {
            setError(error.message);
            setLoading(false);
        });

    }, []);

    if (loading) {
        return <p>Loading users...</p>
    }

    if (error) {
        return <p>Error: </p>;
    }
    
return (
    <div className="users-container">
        <h1>Users Directory</h1>
        <p className="subtitle">Explore our registered users</p>

        <div className="users-grid">
            {users.map((user) => (
                <div className="user-card" key={user.id}>
                    <h2>{user.name}</h2>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>City:</strong> {user.address.city}</p>
                </div>
            ))}
        </div>
    </div>
);
}
export default Users;
import { useState, useEffect } from "react";
function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("")
    useEffect(() => {
         fetch("https://jsonplaceholder.typicode.com/users");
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
        <div>
            <h1>Users List</h1>

            {users.map((user) => (
                <div key={user.id}>
                    <h2>{user.name}</h2>
                    <p>Email: {user.email}</p>
                    <p>City: {user.address.city}</p>
                </div>
            ))}
        </div>
    );
}
export default Users;
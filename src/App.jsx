import { useState, useEffect } from "react";
import { db } from "./firebase-config";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore"; //

function App() {
  const [users, setUsers] = useState([]);
  const usersCollectionRef = collection(db, "users");

  // [READ] Fetch data from Firestore
  const getUsers = async () => {
    const data = await getDocs(usersCollectionRef);
    setUsers(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    getUsers();
  }, []);

  // [CREATE] Add a new user to Firestore
  const createUser = async (newName, newAge) => {
    await addDoc(usersCollectionRef, { name: newName, age: Number(newAge) });
    getUsers(); // Refresh the list
  };

  // [UPDATE] Increase user age by 1
  const updateUser = async (id, age) => {
    const userDoc = doc(db, "users", id);
    await updateDoc(userDoc, { age: age + 1 });
    getUsers();
  };

  // [DELETE] Remove a user
  const deleteUser = async (id) => {
    const userDoc = doc(db, "users", id);
    await deleteDoc(userDoc);
    getUsers();
  };

  return (
    <div style={{ padding: "50px", fontFamily: "sans-serif" }}>
      <h2>Firebase CRUD Tutorial</h2>

      {/* Simple Input Form */}
      <input type="text" id="nameInput" placeholder="Name..." />
      <input type="number" id="ageInput" placeholder="Age..." />
      <button
        onClick={() => {
          const name = document.getElementById("nameInput").value;
          const age = document.getElementById("ageInput").value;
          createUser(name, age);
        }}
      >
        Create User
      </button>

      {/* Render Users List */}
      <div style={{ marginTop: "30px" }}>
        {users.map((user) => (
          <div
            key={user.id}
            style={{
              margin: "10px 0",
              border: "1px solid #ccc",
              padding: "10px",
            }}
          >
            <h3>Name: {user.name}</h3>
            <p>Age: {user.age}</p>
            <button onClick={() => updateUser(user.id, user.age)}>
              Increase Age
            </button>
            <button
              onClick={() => deleteUser(user.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete User
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

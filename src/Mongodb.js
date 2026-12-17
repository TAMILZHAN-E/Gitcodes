import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Mongodb = () => {
  const [name, setname] = useState({
    id: "", name: "", email: "", password: "", mobilenumber: "", district: "", state: ""
  });
  const [value, setvalue] = useState({ age: "", marks: "" });
  const [final, setfinal] = useState({});
  const [UserData, setUserData] = useState([]);

  const handlename = (e) => {
    setname({ ...name, [e.target.name]: e.target.value });
  };

  const handlevalue = (e) => {
    setvalue({ ...value, [e.target.name]: e.target.value });
  };

  const dbvalue = (e) => {
    e.preventDefault(); // Prevents page reload if placed inside a form
    
    // 1. Combine data into a local variable first so axios gets the latest values
    const combinedData = { ...name, ...value };
    setfinal(combinedData);
    console.log(combinedData);

    axios.post('http://localhost:5000/database_values', combinedData)
      .then((res) => console.log("Saved:", res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    
    axios.get('http://localhost:5000/add')
      .then((res) => setUserData(res.data))
      .catch((err) => console.log(err));
  }, []);
    console.log(UserData[0])
  const checklogin=()=>{
    if(UserData[0].password===1234){
      console.log("login success")
    }
    else{
      console.log("login failed")
    }
  }
  return (
    <div>
      <center>
        <h4>Online Admission Enquiry-2026</h4>

        <form>
          ID:<input placeholder='id' name="id" onChange={handlename} /><br />
          Name:<input placeholder='name' name="name" onChange={handlename} /><br />
          Email:<input placeholder='email' name="email" onChange={handlename} /><br />
          Password:<input placeholder='password' name="password" onChange={handlename} /><br />
          MobileNumber:<input placeholder='number' name="mobilenumber" onChange={handlename} /><br />
          District:<input placeholder='district' name="district" onChange={handlename} /><br />
          State:<input placeholder='state' name="state" onChange={handlename} /><br /><br />
        </form>

        <form>
          Age:<input placeholder='age' name="age" onChange={handlevalue} /><br />
          Marks:<input placeholder='marks' name="marks" onChange={handlevalue} /><br /><br />
        </form>

        <button onClick={checklogin}>Submit</button>
      </center>
    </div>
  );
};

export default Mongodb;

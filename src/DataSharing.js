import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
const DataSharing = () => {
  const [storage, setstorage] = useState({
    id: sessionStorage.getItem("id") || "",
    name: sessionStorage.getItem("name") || "",
    price: sessionStorage.getItem("price") || "",
    status: sessionStorage.getItem("status") || ""
  })

  const handle = (e) => {
    setstorage({...storage,[e.target.name]:e.target.value})
    sessionStorage.setItem(e.target.name,e.target.value)

  }
  const handlepost=()=>{
    axios.post("http://localhost:5000/datapost",storage)
  }
 const handleput=()=>{
  axios.put(`http://localhost:5000/datapost/${storage.id}`,storage)
 }
 const handledel=()=>{
  axios.delete(`http://localhost:5000/datapost/${storage.id}`,storage)
 }
  useEffect(()=>{
    axios.get("http://localhost:5000/datapost")
    .then(res=>console.log(res.data))
},[])

  return (
    <div>
      <form onSubmit={handledel}>
        id=<input name="id" onChange={handle} value={storage.id} /><br />
        name=<input name="name" onChange={handle} value={storage.name} /><br />
        price=<input name="price" onChange={handle} value={storage.price} /><br />
        status=<input name="status" onChange={handle} value={storage.status} /><br />
        <button type='Submit'>POST</button>
      </form>
    </div>
  )
}
export default DataSharing
import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'

export default function CategoryManagement() {
    
    let [categoryname, setCategoryName] = useState("");
    let [categories, setCategories] = useState([]);

    let addcategory = (e) => {
        e.preventDefault();
        let category = {name: categoryname};
        axios.post("http://localhost:8080/addcategory", category)
            .then((response) => { 
                alert(response.data);
                setCategoryName("");

            })
            .catch((error) => {alert(error)})
    }

    useEffect(()=>
    {
      axios.get("http://localhost:8080/findallcategories")
      .then((responce)=>{console.log(responce.data);
        setCategories(responce.data)
      })
      .catch((error)=>{alert(error)})

    },[])

  return (
    <div>
        <form onSubmit={addcategory}>
              select categoryname:<select className="form-select" value={categoryname} onChange={e => setCategoryName(e.target.value)}>

                <option value="">Select Category</option>
                <option value="Electronics">Electronics</option>
                <option value="Stationary">Stationary</option>
                <option value="Cloths">Cloths</option>
                <option value="Beauty">Beauty</option>
              </select>

                <button type="submit" className="btn btn-success px-4">Add Category</button>

        </form>

        <table className="table table-bordered table-dark">
            <thead>
                <tr>
                    <th>Category ID</th>
                    <th>Category Name</th>
                </tr>
            </thead>

            <tbody>
                {categories.map((c) => (
                    <tr>
                        <td>{c.categoryid}</td>
                        <td>{c.name}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}
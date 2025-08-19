import React, { useState } from 'react'

function Home() {
    const [data,setData] = useState([
        {id:1,name :"Laptop",isAvailable:true,price:1000},
        {id:2,name :"Mobile",isAvailable:false,price:500},
    ]);
    const [openModal,SetOpenModal]= useState(false);
    const [Search,setSearch] = useState("");
    const [filteredData,setFilteredData] = useState([]);
    const [item,setItem] = useState({});

    const handleMOdal = (items) => {
        setItem(items);
        SetOpenModal(true);
    }

    const handleSearch = () => {
        const filteredDatas = data.filter(item => 
            item.name.toLowerCase().includes(Search.toLowerCase())
        );
        setData(filteredData);
        setSearch(""); 
    }

  return (
    <div className='home-page'>
        <h1 className='heading'>Scrap Item List</h1>
        <div className='search-bar'>
        <input type="text" className='form-input' placeholder='Search here' value={Search} onChange={(e) => setSearch(e.target.value)} />
                <i class="fa-solid fa-magnifying-glass" onClick={() => handleSearch()}></i>

        </div>
        <p style={{color:'grey', textAlign:"center", fontSize:"13px"}}>Click an item to view more details.</p>
        <table>
            <tr>
                <th>Id</th>
                <th>Item</th>
                <th>Isavailable</th>
                <th>Price</th>
            </tr>
            {data.map(item => (
                <tr key={item.id} onClick={() => handleMOdal(item)}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.isAvailable ? "Yes" : "No"}</td>
                    <td>{item.price}</td>
                </tr>
            ))}
        </table>

        {openModal && (
            <div className='modal'>
                <div className='modal-content'>
                <span className='close' onClick={() => SetOpenModal(false)}>&times;</span>
                <h2>Item Details</h2>
                <p>Item ID: {item.id}</p>
                <p>Item Name: {item.name}</p>
                <p>Is Available: {item.isAvailable ? "Yes" : "No"}</p>
                <p>Price: ${item.price}</p>
                </div>  
                
            </div>
        )}
        
    </div>
  )
}

export default Home
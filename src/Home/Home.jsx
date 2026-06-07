import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'

const home = () => {
    const navigate = useNavigate("");
    return (
        <div>
            <h2>this is home page</h2>
            <Link to="/add">Add</Link>
            
            <Outlet />


        </div>
    )
}

export default home

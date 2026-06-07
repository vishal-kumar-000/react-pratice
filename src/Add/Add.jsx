import React from 'react'
import { Link, Outlet } from 'react-router-dom'


const Add = () => {

    return (
        <div>
            <h1>this is add off the item</h1>

            <Link to="/add/:id/:product"></Link>

        </div>

    )
}

export default Add

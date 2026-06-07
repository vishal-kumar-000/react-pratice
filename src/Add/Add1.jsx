import React from 'react'
import { useParams } from 'react-router-dom'

const Add1 = () => {
    const { id,product } = useParams();
    return (
        <div>
            <h1>this is id {id}</h1>
            <h1>this is produnct {product}</h1>
            <h2>{id>=10?<p>this is nice</p>:"this is not nice"}</h2>
        </div>
    )
}

export default Add1

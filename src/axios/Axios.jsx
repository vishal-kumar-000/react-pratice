import React, { Fragment, useEffect, useState } from "react"
import axios from 'axios';



const Axios = () => {
    const [statevar, stateFun] = useState([]);
    const [name, setName] = useState("");
    useEffect(() => {
        fetchUser();
    }, [])
    const fetchUser = async () => {
        try {
            const res = await axios.get("https://jsonplaceholder.typicode.com/users");
            stateFun(res.data);
        }
        catch (err) {
            console.log(err.message);
        }
    }
    const custom = (e) => {
        setName(e.target.value);
    }
    const addUser = () => {
        const updateUser = {
            name,
            id: statevar.length + 1,
        }
        console.log(updateUser);
        stateFun([updateUser, ...statevar]);
        axios.post("https://jsonplaceholder.typicode.com/users", updateUser).then((res) => {
            console.log(res);
            stateFun([res.data, ...statevar]);
        })
    }
    statevar.sort((a, b) => {
        return a.id - b.id
    })

    // delte user 
    const deleteuser = (id) => {

        stateFun(statevar.filter((u) => u.id !== id));
        axios.delete("https://jsonplaceholder.typicode.com/users/${id}");
    }
    const patchFun = (d) => {
        const updateOther = {
            ...d,
            name: d.name + "  updated",
        }
        console.log(updateOther)
        stateFun(statevar.map((u) => (u.id === d.id ? updateOther : u)));
        axios.patch("https://jsonplaceholder.typicode.com/users/${d.id}", updateOther);
    }


    return (
        <Fragment>
            <h1 className="bg-red-500">this is axios</h1>



            <input type="text" onChange={custom} />
            <button onClick={addUser}>submit</button>
            <table border="1">
                <thead>
                    <tr>

                        <th>name</th>
                        <th>id</th>
                    </tr>
                </thead>
                {
                    statevar.map((d) => {
                        return (
                            <tbody>
                                <tr key={d.id}>


                                    <td>{d.name}</td>
                                    <td>{d.id}</td>
                                    <button onClick={() => {
                                        deleteuser(d.id)
                                    }}>delete

                                    </button>
                                    <button onClick={() => {
                                        patchFun(d)
                                    }}>patch</button>
                                </tr>
                            </tbody>
                        )
                    })
                }



            </table>
        </Fragment>
    )
}
export default Axios
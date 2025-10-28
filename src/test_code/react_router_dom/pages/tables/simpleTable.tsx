import { useEffect, useState } from "react";
import "./table.css";
import { IoMdArrowDropdown, IoMdArrowDropup } from "react-icons/io";

export const SimpleTable = () => {
    interface tableData {
        username: string,
        email: string,
        age: number,

    }

    const usersData: tableData[] = [
        {
            username: "john_doe",
            email: "john.doe@example.com",
            age: 28
        },
        {
            username: "alice_smith",
            email: "alice.smith@example.com",
            age: 34
        },
        {
            username: "charlie_brown",
            email: "charlie.brown@example.com",
            age: 22
        },
        {
            username: "susan_lee",
            email: "susan.lee@example.com",
            age: 41
        },
        {
            username: "mike_jones",
            email: "mike.jones@example.com",
            age: 29
        }
    ];

    let [users, setUsers] = useState<tableData[]>(usersData);

    const [ageFilterActive, setAgeFilterIsActive] = useState<boolean>(false)

    const handleAscending = () => {
        setUsers(users.sort((a, b) => a.age - b.age))
        setAgeFilterIsActive(!ageFilterActive)
    }
    const handleDescending = () => {
        setUsers(users.sort((a, b) => b.age - a.age))
        setAgeFilterIsActive(!ageFilterActive)
    }

    const [inputValue, setInputValue] = useState('')

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        e.preventDefault();
        setInputValue(e.target.value);

        filterEmails(e.target.value);
        console.log(inputValue)


        // setUsers(usersData);

    }
    // useEffect(()=>{filterEmails(inputValue)},[inputValue])

    function filterEmails(text: string) {
        console.log('________Text_______')
        console.log(text)
        if (text) {
            setUsers(usersData.filter(user => user.email.includes(text)));

        }
        else {
            setUsers(usersData);
        }
        console.log('________USERS_______')
        console.log(users);

    }


    return (
        <div className="border rounded-2xl p-[20px]">


            <form
                onSubmit={() => { }}
                className="flex items-center "
            >

                <label>Search</label>
                <input 
                onChange={handleChange} 
                type="search" 
                placeholder="Search by email" 
                value={inputValue} 
                className="interactive"/>

            </form>


            <table className="" >

                <thead>
                    <tr className="  py-[5px] px-[15px]  ">
                        <th>Name</th>
                        <th>Email</th>
                        <th
                            className="interactive relative cursor-pointer flex items-center"
                            onClick={() => { setAgeFilterIsActive(!ageFilterActive) }}
                        >Age {ageFilterActive ? <IoMdArrowDropup fontSize={20} /> : <IoMdArrowDropdown fontSize={20} />}
                            <div
                                className={`options absolute bottom-[-88px] bg-cyan-200 p-[10px] gap-2 ${ageFilterActive ? "block " : "hidden"}`}
                            >
                                <button onClick={() => { handleAscending() }}>Accending</button>
                                <button onClick={() => { handleDescending() }}>decending</button>
                            </div>
                        </th>
                    </tr>
                </thead>

                <tbody>

                    {users.length ? users.map((user, index) => (

                        <tr key={index}>
                            <td>
                                {user.username}
                            </td>
                            <td>
                                {user.email}
                            </td>
                            <td>
                                {user.age}
                            </td>
                        </tr>

                    ))
                        : <tr><td>No User available!</td></tr>
                    }
                </tbody>

            </table>

        </div>
    )
}
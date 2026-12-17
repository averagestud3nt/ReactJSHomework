import React,{Component, useState} from "react";
import UserCard from "./UserCard.jsx"


class UserList extends Component
{
    constructor(props)
    {
        super(props);
        this.state = {users: [
            {id: 1, name: "micheal", age: 10, avatar: undefined}
        ], text: "", number: 0, option: "src/homework/homework4/images/avatar1.png"};
    }

    HandleFormSubmit = (e) =>
    {
        e.preventDefault();

        const user = {
            id: Math.random(),
            name: this.state.text != "" ? this.state.text : "default",
            age: this.state.number != 0 ? this.state.number : 18,
            avatar: this.state.option
        };

        this.setState({...this.state, users: [user,...this.state.users]})
        
    }


    render()
    {
        return (
            <div className="main-form">
                <div>
                    <form action="" onSubmit={this.HandleFormSubmit}>
                        <input type="text" onChange={(e) => this.setState({...this.state, text:e.target.value})} /><br />
                        <input type="number" onChange={(e) => this.setState({...this.state,number:e.target.value})} /><br />
                        <select name="" id="" onChange={(e) => this.setState({...this.state,option:e.target.value})}>
                            <option value="src/homework/homework4/images/avatar1.png">img1</option>
                            <option value="src/homework/homework4/images/avatar2.png">img2</option>
                        </select>
                        <button>Create new profile</button>
                    </form>
                </div>
                <div>
                    {this.state.users.map((user, index) => (<UserCard name={user.name} age={user.age} avatar={user.avatar} key={index} />))}
                </div>
            </div>
        );
    }
}

export default UserList;
import React, {Component} from "react";

function App()
{

    return (
        <div>
            <ColorChanger colors={["red","green","yellow"]} />
        </div>
    );
}

export default App;

class ColorChanger extends Component
{
    constructor(props)
    {
        super(props)
        this.state ={
            color: this.props.colors[0]
        }
    }

    HandleOnChange = (e) =>
    {
        this.setState({color: e.target.value})
    }

    render() {
        return (
            <div style={{backgroundColor: this.state.color}}>
                <h1>Hello</h1>
                <select onChange={this.HandleOnChange}>
                    {this.props.colors.map((value) => (<option>{value}</option>))}
                </select>
            </div>
    );};
}
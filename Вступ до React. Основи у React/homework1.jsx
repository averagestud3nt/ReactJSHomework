import React, {Component} from "react";

function App() 
{
    return (
        <div>
            <ButtonWithLimit value="10" />
        </div>
    );
}

export default App;

class ButtonWithLimit extends Component
{
    constructor(params)
    {
        super(params);
        this.state =
        {
            clicks:0 
        }
    }

    OnClick = () =>
    {
        this.setState((prevState) => {return prevState.clicks < this.props.value ? {clicks: prevState.clicks + 1} : {clicks: prevState.clicks}})
    }

    render(){
        return (
            <div>
                <p>{this.state.clicks}</p>
                <button onClick={this.OnClick} disabled={this.state.clicks < this.props.value ? false : true}>+</button>
            </div>
        );
    };
}
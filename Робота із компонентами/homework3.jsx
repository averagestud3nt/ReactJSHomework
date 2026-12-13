import React, {Component} from "react";

function App()
{

    return (
        <div>
            <Timer />
        </div>
    );
}

export default App;

class Timer extends Component
{
    constructor(props)
    {
        super(props)
        this.state = {time:0};
    }

    Tick = () =>
    {
        this.setState((prevState) => ({time: prevState.time + 1}));
    }

    componentDidMount()
    {
        this.interval = setInterval(() => this.Tick(), 1000)
    }

    componentWillUnmount()
    {
        clearInterval(this.interval)
    }

    render(){
        return (
            <div>{this.state.time}</div>
    )};
}
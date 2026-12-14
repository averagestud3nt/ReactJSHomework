import React, {Component} from "react";

class Header extends Component {
    constructor(params)
    {
        super(params);
    }

    render()
    {
        return (
            <header>{this.props.title}</header>
        )
    }
}

export default Header;
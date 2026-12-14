import React, {Component} from "react";

class Footer extends Component {
    constructor(params)
    {
        super(params);
    }

    render()
    {
        return (
            <footer>{this.props.title}</footer>
        )
    }
}

export default Footer;
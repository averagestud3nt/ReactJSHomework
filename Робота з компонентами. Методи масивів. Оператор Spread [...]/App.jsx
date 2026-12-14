import React, {Component} from "react";
import { createRoot } from 'react-dom/client'
import Header from "./components/Header.jsx";
import UserList from "./components/UserList.jsx"
import Footer from "./components/Footer.jsx"
import "./styles.css"


function App(params)
{
    return (
        <div>
            <Header title={params.Header} />
            <UserList />
            <Footer title={params.Footer}></Footer>
        </div>
    );
}

createRoot(document.getElementById('root')).render(
    // <StrictMode>
        <App Header="Homework" Footer="Homework"/>
    // </StrictMode>
)
import React from "react";
import '../src/App.css'

const Cell = (props) => {
    return(
        <div className="cell" onClick={props.onClick}>
            <h2>{props.value}</h2>
        </div>
    );
}

export default Cell;
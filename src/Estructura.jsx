import React from 'react'
import { useEffect } from "react";

function Estructura () {
    useEffect(()=>{
        alert("carga de componente")
        console.log("ejecutar ")
    },[])
    return (
        <div>
            <h1>Estructura UseEffect</h1>
        </div>
    )
}

export default Estructura;

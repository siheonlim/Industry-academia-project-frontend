import React from "react";


import { Route, Routes } from 'react-router-dom';


import { Main, LogIn, HeadQuarters } from "./pages";


const Router = () => {

    return (
        <div className="app">
            <Routes>
                <Route
                    path="/main"
                    element={<Main
                    />}
                />
                <Route
                    path="/"
                    element={<LogIn
                    />}
                />
                <Route
                    path="head"
                    element={<HeadQuarters/>}/>
            </Routes>
        </div>
    )
}

export default Router;
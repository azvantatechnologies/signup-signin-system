import React ,{ useContext } from "react";
import ThemeContext from "./ThemeContext";

const ThemeToggle = () => {

    const {theme , setTheme} = useContext(ThemeContext);

    const toggle = () =>{
        setTheme(theme === 'light' ? 'dark' : 'light')
    }

    return(
        <div style={{background: theme === 'light' ? '#fff' : '#222' , color : theme === 'light' ? '#000' : '#fff' , padding: '20px'}}>
            <p>Current theme : {theme}</p>
            <button onClick={toggle}>Toggle Theme</button>
        </div>
    )
}
export default ThemeToggle
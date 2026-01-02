

import { useTheme } from "./ThemeProvider" ;


 
   
export const ChangeColor=() =>{
  const {setThemeColor ,setBgColor } = useTheme();
   const {themeColor} =useTheme();
    const {bgColor} =useTheme();

    return(
        <div>
            <h1>my theme</h1>
        <button onClick ={()=>setThemeColor("dark")}> click </button>
          <button onClick ={()=>setBgColor("red")}> click to red </button>      
        <h1>current theme :{themeColor}</h1>
        <h1>current backGroundColor :{bgColor}</h1>
           
        </div>

    );  

       
}
export default ChangeColor;

import { createContext, useState ,useContext } from 'react';



 export const ThemeContext = createContext();


export const ThemeContextProvider = ({ children }) =>{
 const [themeColor, setThemeColor] = useState("light ");
 const [bgColor , setBgColor] = useState("red ");
 

  console.log(children);
     
    return (
        <ThemeContext.Provider value = {{ themeColor ,setThemeColor, bgColor, setBgColor}} >
           {children}
        </ThemeContext.Provider>

    );     

  

};
export const useTheme = () => useContext(ThemeContext);
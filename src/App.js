

  import { ChangeColor } from "./ChangeColor";
  import { ThemeContextProvider  } from "./ThemeProvider";
  import './App.css';

function App() {

  return (
   <ThemeContextProvider >
    <h2>context example</h2>
    <ChangeColor  />
   </ThemeContextProvider>
  );

}


export default App;


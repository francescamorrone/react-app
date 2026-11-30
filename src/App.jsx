import Button from './components/Button';
import Image from './components/Image';
import './App.css';


import reactLogo from './assets/reactLogo.png'; 
import codingImg from './assets/webDev.png'; 

function App() {
  return (
    <div className="app-container">

      <Button text="Sono un button" />
      
      <Image 
        imageUrl={reactLogo} 
        description="Sono un button collegato alle immagini" 
      />
      
      <Image 
        imageUrl={codingImg} 
        description="Sono un button collegato alle immagini" 
      />
      
      
      <Button text="Sono un nuovo button, sto altrove" />
    </div>
  );
}

export default App;
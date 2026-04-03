import logo from './logo.svg';
import './App.css';
import Home from './home';
import Expertise from './expertise';
import Work from './work';
import Experience from './experience';
import Education from './education';
import Contact from './contact';
import Certificate from './certificate';
function App() {
  return (
    <div className="App">
      <Home>
      </Home>
      <Expertise></Expertise>
      <Work></Work>
      <Experience></Experience>
      <Education></Education>
      <Certificate></Certificate>
      <Contact></Contact>
    </div>
  );
}

export default App;

import './App.css';
import { ReactComponent as Sun } from "./images/Sun.svg";
import { ReactComponent as Moon } from "./images/Moon.svg";
import "./DarkMode.css";

function App() {
  const setDarkTheme = () => {
    document.querySelector("body").setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }

  const setLightTheme = () => {
    document.querySelector("body").setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  }

  const selectedTheme = localStorage.getItem('theme');

  if (selectedTheme === "dark") {
    setDarkTheme();
  }
  const toggleTheme = e => {
    if (e.target.checked) setDarkTheme()
    else setLightTheme();
  }
  return (
    <div className="dark_mode">
      <input
        className='dark_mode_input'
        type="checkbox"
        name="check"
        onChange={toggleTheme}
        id='darkmode-toggle'
      />
      <label className='dark_mode_label' for='darkmode-toggle'>
        <Sun />
        <Moon />
      </label>
    </div>
  );
}

export default App;

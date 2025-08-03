import WeatherWidget from './components/WeatherWidget';
import { useState } from 'react';
import { Sun, Moon } from 'lucide-react'; 

import lightBg from './assets/light-bg.jpg';
import darkBg from './assets/dark-bg.jpg';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const bgStyle = {
    backgroundImage: `url(${theme === 'light' ? lightBg : darkBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };
  const bgImage = theme === 'light' ? lightBg : darkBg;

  return (
   
<div
      className="w-full h-full overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute top-3 right-3 z-50">
  <button
    onClick={toggleTheme}
 className="absolute p-2 rounded-full bg-transparent hover:bg-white/20 backdrop-blur-md transition"
    title="Toggle Theme"
  >
    {theme === 'light' ? '🌙' : '☀️'}
  </button>
  </div>
     <div className="w-[500px] h-[550px] rounded-2xl shadow-xl overflow-hidden border-2 border-black">
      <div
        className="relative w-full h-full flex justify-center items-center transition-all duration-300"
        style={bgStyle}
      >

<div
   className="relative w-full h-full p-4 rounded-[16px] border-[2px] border-black overflow-hidden shadow-xl backdrop-blur-md"
  
>
    <div className="w-full h-full flex justify-center items-center p-4">
      <WeatherWidget theme={theme} />

      </div>
    </div>
    </div>
</div></div>
  );
}

export default App;

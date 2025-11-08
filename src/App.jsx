import React, { useState } from 'react';
import Container from './components/Container';
import Button from './components/Button';
import Navigation from './components/Navigation';
import "./App.css"
function App() {
  const [message, setMessage] = useState('Добро пожаловать в React Hello World!');
  const [clickCount, setClickCount] = useState(0);

  const ButtonClick = () => {
    setClickCount(prev => prev + 1);
  };

  const ResetClick = () => {
    setClickCount(0);
  };

  const MenuItemClick = (item) => {
    setMessage(`Вы выбрали: ${item.label}`);
  };

  const menuItems = [
    { label: 'Главная', href: '#' },
    { label: 'Контакты', href: '#' },
    { label: 'О нас', href: '#' },
  ];

  return (
    <div className="App">
      <Navigation 
        logo="React Hello World"
        menuItems={menuItems}
        onMenuItemClick={MenuItemClick}
      />
      
      <Container>
        <header className="app-header">
          <h1>Hello World!</h1>
        </header>

        <main className="main-content">
          <div className="content-section">
            <p className="message">{message}</p>
            
            <div className="button-group">
              <Button 
                variant="primary" 
                size="large"
                onClick={ButtonClick}
              >
                Счетчик (+1)
              </Button>
              
              <Button 
                variant="secondary"
                onClick={ResetClick}
              >
                Сбросить
              </Button>
            </div> 
            <div className="stats">
              <p>Количество нажатий: <strong>{clickCount}</strong></p>
            </div>
          </div>
        </main>
      </Container>
    </div>
  );
}
export default App;
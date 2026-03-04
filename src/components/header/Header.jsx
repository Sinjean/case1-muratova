import './Header.css';
export function Header() {
    return (
        <header className="header">
            <div className="logo">Меня зовут Жанна</div>
            <nav className="nav">
                <li>На главную</li>
                <li>Работы</li>
                <li>Отзывы</li>
                <li>Блог</li>
            </nav>
            <button className='button-contact'>Контакты</button>
        </header>
    )
}

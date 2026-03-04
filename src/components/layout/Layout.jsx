import './Layout.css';
import zhanna from '../../assets/zhanna.jpg'
export function Layout({ children }) {

    return (
        <main className="layout">
            {children}

            <div className="info"> 
                    <div className="info__text">
                        <h1 >Меня зовут Жанна,</h1>
                        <h1>изучаю реакт</h1>
                    </div>
                        <p className='info-p'>Цель - научиться писать сайты на реакте.</p>

            </div>
                        

            <img src={zhanna} alt="Zhanna" className='myfoto'/>        
        
        </main>
    )
}
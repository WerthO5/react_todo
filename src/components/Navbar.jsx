import React, { useState } from 'react'
import searchIcon from '/public/images/search.svg'
import backIcon from '/public/images/back.svg'
import closeIcon from '/public/images/close.svg'
import { useTranslation } from 'react-i18next'
import '../i18n'

const Navbar = ({ search, setSearch }) => {

  const [isNav, setIsNav] = useState(true)

  const { t, i18n } = useTranslation()
  
  const changeLang = () => {
    const newLang = i18n.language == 'ru' ? 'uz' : 'ru'
    i18n.changeLanguage(newLang)
  }

  return (
    <>
      <nav className="nav">
        {isNav ? (
          <>
            <button onClick={() => changeLang()} className="nav__lang">
              {i18n.language == 'ru' ? 'UZ' : 'RU'}
            </button>
            <h1 className="nav__title">Заметки</h1>
            <button className="nav__search" onClick={() => setIsNav(false)}>
              <img src={searchIcon} alt="" />
            </button>
          </>
        ) : (
          <>
              <button className="nav__back" onClick={() => setIsNav(true)}>
                  <img src={backIcon} alt="" />
              </button>
              <input 
                type="text" 
                className="nav__input"
                placeholder='Поиск...'
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <button className="nav__close" onClick={() => setSearch('')}>
                <img src={closeIcon} alt="" />
              </button>
          </>  
        )}

      </nav>
    </>
  )
}

export default Navbar
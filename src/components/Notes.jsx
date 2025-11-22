import React, { useState } from 'react'
import listIcon from '/public/images/list.svg'
import gridIcon from '/public/images/grid.svg'
import NotesItem from './NotesItem'
import { useTranslation } from 'react-i18next'

const Notes = ({ notes }) => {

    const [view, setView] = useState(true)

    let icon = view ? listIcon : gridIcon
    let btnText = view ? 'Список' : 'Сетка'

    const notesListClass = `notes__list ${!view ? 'active' : ''}`

    const { t } = useTranslation()


  return (
    <>
        <div className="container">
            <div className="notes__filter">
                <h2 className="notes__filter-title">
                    {notes.length > 0 ? t('allNotes') : 'Нет заметок'}
                </h2>
                <button onClick={() => setView(!view)} className="notes__filter-btn">
                    <img src={icon} alt="" />
                    {btnText}
                </button>
            </div>
            <div className={notesListClass}>
                {notes.map((item) => (
                    <NotesItem
                        key={item.id}
                        item={item}
                        view={view}
                    />
                ))}
            </div>
        </div>
    </>
  )
}

export default Notes
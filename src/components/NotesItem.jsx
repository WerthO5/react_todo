import React, { useContext } from 'react'
import editIcon from '/public/images/edit.svg'
import delIcon from '/public/images/del.svg'
import { TodoContext } from '../context'

const NotesItem = ({ item, view }) => {

    const notesItemTopClass = `notes__item-top ${!view ? 'active': ''}`
    const { deleteNoteHandler, editNoteHandler } = useContext(TodoContext)


  return (
    <>
        <div className="notes__item">
            <div className={notesItemTopClass}>
                <h2 className="notes__item-title">{item.title}</h2>
                <span className="notes__item-date">{item.date}</span>
            </div>
            <p className="notes__item-text">{item.text}</p>
            {item.edited && 
                <p className="notes__item-edited">
                    Изменено
                </p>
            }
            <div className="notes__item-btns">
                <button 
                    className="notes__item-btn blue"
                    onClick={() => editNoteHandler(item)}
                >
                    <img src={editIcon} alt="" />
                    РЕДАКТИРОВАТЬ
                </button>
                <button 
                    className="notes__item-btn red"
                    onClick={() => deleteNoteHandler(item.id)}
                >
                    <img src={delIcon} alt="" />
                    Удалить
                </button>
            </div>
        </div>
    </>
  )
}

export default NotesItem
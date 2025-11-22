import React, { useContext, useState } from 'react'
import { toast } from 'react-toastify'
import { v4 } from 'uuid'
import { TodoContext } from '../context'

const Modal = () => {

    const { isEdit,closeModal, addOrChangeNoteHandler, currentNote } = useContext(TodoContext)
    const [title, setTitle] = useState(currentNote?.title ?? '')
    const [text, setText] = useState(currentNote?.text ?? '')

    const addOrChangeNote = () => {
        if(title.length > 1 && text.length > 1) {
            const note = {
                id: currentNote?.id ?? v4(),
                title: title,
                text: text,
                date: new Date().toLocaleDateString(),
                edited: isEdit ? true : false
            }
            addOrChangeNoteHandler(note)
            let txt = isEdit ? 'Заметка изменена' : `Заметка ${title} добавлена`
            toast.success(txt, {
                position: "top-right",
                autoClose: 2000
            })
            closeModal()
        }else {
            toast.error(`Ошибка при создании заметки`, {
                position: "top-right",
                autoClose: 2000
            })
        }
    }


  return (
    <>
        <div className="modal" onClick={() => closeModal()}>
            <div className="modal__box" onClick={(event) => event.stopPropagation()}>
                <h2 className="modal__box-title">
                    {isEdit ? 'Изменить заметку' : 'Добавить заметку'}
                </h2>
                <div className="modal__box-fields">
                    <label>
                        <input 
                            type="text" 
                            placeholder='Title'
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                        />
                        <span>Title</span>
                    </label>
                    <label>
                        <input 
                            type="text"
                            placeholder='Text'
                            value={text}
                            onChange={(event) => setText(event.target.value)}
                        />
                        <span>Text</span>
                    </label>
                </div>
                <div className="modal__box-btns">
                    <button 
                        className="modal__box-btn red"
                        onClick={() => closeModal()}
                    >
                        Отмена
                    </button>
                    <button 
                        className="modal__box-btn blue"
                        onClick={() => addOrChangeNote()}
                    >
                        {isEdit ? 'Изменить' : 'Добавить'}
                    </button>
                </div>
            </div>
        </div>
    </>
  )
}

export default Modal
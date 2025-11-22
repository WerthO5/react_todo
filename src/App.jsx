import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Notes from "./components/Notes"
import editIcon from '/public/images/edit.svg'
import Modal from "./components/Modal"
import { ToastContainer } from "react-toastify"
import { TodoContext } from "./context"

function App() {

  const getLocalStorage = () => localStorage.notes ? JSON.parse(localStorage.notes) : []
  const setLocalStorage = () => localStorage.notes = JSON.stringify(notes)
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [currentNote, setCurrentNote] = useState(null)
  const [notes, setNotes] = useState(getLocalStorage)


  const filteredNotes = notes.filter((note) => note.title.toLowerCase().includes(search.toLowerCase()))



  const addOrChangeNoteHandler = (note) => {
    if(isEdit) {
      const updatedNotes = notes.map((item) => {
        if(item.id == note.id) {
          return note
        }
        return item
      })
      setNotes(updatedNotes)
    }else {
      setNotes([...notes, note])
    }
   
  }

  const deleteNoteHandler = (id) => {
    setNotes(notes.filter((note) => note.id != id))
  }

  const editNoteHandler = (item) => {
    setIsEdit(true)
    openModal()
    setCurrentNote(item)
  }


  const openModal = () => {
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsEdit(false)
    setCurrentNote(null)
    setIsModalOpen(false)
  }

  useEffect(()  => {
    setLocalStorage()
  }, [notes])

  return (
    <>
      <TodoContext.Provider value={{
        deleteNoteHandler,
        closeModal,
        addOrChangeNoteHandler,
        editNoteHandler,
        currentNote,
        isEdit
      }}>
        <ToastContainer />
        <Navbar search={search} setSearch={setSearch}/>
        <Notes notes={filteredNotes} />
        {isModalOpen &&
          <Modal />
        }
        {!isModalOpen &&
          <button className="addNote" onClick={() => openModal()}>
            <img src={editIcon} alt="" />
          </button>
        }
      </TodoContext.Provider>
    </>
  )
}

export default App

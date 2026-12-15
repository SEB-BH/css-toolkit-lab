const openModalButtonEl = document.querySelector('#open-modal')
const closeModalButtonEl = document.querySelector('#close-modal')
const modalEl = document.querySelector('#modal')

openModalButtonEl.addEventListener('click', () => {
  modalEl.showModal()
})

closeModalButtonEl.addEventListener('click', () => {
  modalEl.close()
})

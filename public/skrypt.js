const okno = document.getElementById("szczegoly");
okno.addEventListener("show.bs.modal", (zdarzenie) => {
  const przycisk = zdarzenie.relatedTarget;
  okno.querySelector(".modal-title").textContent = przycisk.dataset.nazwa;
  okno.querySelector(".modal-body").textContent = przycisk.dataset.opis;
});

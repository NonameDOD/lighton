let jatekTer = null;

function ujJatekIndit() {
  const n = parseInt(document.getElementById("gridSize").value, 10);

  const board = document.getElementById("board");
  board.innerHTML = "";

  document.getElementById("winBanner").classList.remove("show");
  document.getElementById("boardOverlay").classList.remove("show");
  document.getElementById("stepCount").textContent = "0";
  document.getElementById("activeCount").textContent = "0";

  jatekTer = new JatekTer(n, board);
}

document.getElementById("ujJatek").addEventListener("click", ujJatekIndit);
document.getElementById("gridSize").addEventListener("change", ujJatekIndit);
ujJatekIndit();
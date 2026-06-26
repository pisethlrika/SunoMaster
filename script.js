const importBtn = document.getElementById("importBtn");
const enhanceBtn = document.getElementById("enhanceBtn");
const fileCard = document.getElementById("fileCard");
const statusText = document.getElementById("statusText");

importBtn.addEventListener("click", () => {
  fileCard.innerHTML = `
    <h3>MySong.wav</h3>
    <p>Ready for mastering</p>
  `;

  statusText.textContent = "Status: Song loaded";
  enhanceBtn.disabled = false;
});

enhanceBtn.addEventListener("click", () => {
  statusText.textContent = "Status: Enhancing for release...";
  
  setTimeout(() => {
    statusText.textContent = "Status: Master complete";
  }, 2000);
});
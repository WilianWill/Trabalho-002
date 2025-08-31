// Exibe um loading animado na tela
export function showLoading() {
  let loading = document.getElementById("loading-spinner");
  if (!loading) {
    loading = document.createElement("div");
    loading.id = "loading-spinner";
    loading.style.position = "fixed";
    loading.style.top = "0";
    loading.style.left = "0";
    loading.style.width = "100vw";
    loading.style.height = "100vh";
    loading.style.display = "flex";
    loading.style.alignItems = "center";
    loading.style.justifyContent = "center";
    loading.style.background = "rgba(255,255,255,0.7)";
    loading.style.zIndex = "9999";
    loading.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;">
        <div class="spinner" style="width:60px;height:60px;border:6px solid #1565c0;border-top:6px solid #42a5f5;border-radius:50%;animation:spin 1s linear infinite;"></div>
        <span style="margin-top:18px;color:#1565c0;font-size:1.2rem;font-weight:600;">Carregando filmes...</span>
      </div>
      <style>
        @keyframes spin { 0% { transform: rotate(0deg);} 100% { transform: rotate(360deg);} }
      </style>
    `;
    document.body.appendChild(loading);
  } else {
    loading.style.display = "flex";
  }
}

export function hideLoading() {
  const loading = document.getElementById("loading-spinner");
  if (loading) {
    loading.style.display = "none";
  }
}

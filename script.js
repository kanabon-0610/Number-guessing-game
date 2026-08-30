const slider = document.querySelector("#slider");
const num = document.querySelector("#num");
const sendBtn = document.querySelector("#send-btn");
const result = document.querySelector("#result");
const resetBtn = document.querySelector("#reset-btn");

let randomNumber;

reset();

function reset() {
  sendBtn.disabled = false;
  slider.max = 100;
  slider.min = 1;
  slider.value = 1;
  num.textContent = slider.value;
  result.textContent = "ここに結果が表示されます。";
  result.style.backgroundColor = "#cccccc";
  result.style.color = "#1a1a1a";
  resetBtn.style.display = "none";
  randomNumber = Math.floor(Math.random() * 100) + 1;
}

slider.addEventListener("input", () => {
  num.textContent = slider.value;
});

sendBtn.addEventListener("click", () => {
  sendBtn.disabled = true;
  sendBtn.textContent = "判定中";
  result.textContent = "";
  result.style.backgroundColor = "#cccccc";
  result.style.color = "#1a1a1a";

  setTimeout(() => {
    sendBtn.disabled = false;
    sendBtn.textContent = "送信";

    const value = Number(slider.value);

    if (value === randomNumber) {
      result.textContent = "正解！";

      result.style.backgroundColor = "#99ff99";
      result.style.color = "#003300";
      resetBtn.style.display = "block";

      sendBtn.disabled = true;
    } else if (value < randomNumber) {
      result.textContent = "もっと大きいよ！";

      result.style.backgroundColor = "#99bbff";
      result.style.color = "#001133";
      slider.min = value + 1;

      slider.value = slider.min;
    } else {
      result.textContent = "もっと小さいよ！";

      result.style.backgroundColor = "#ff9999";
      result.style.color = "#330000";

      slider.max = value - 1;
      slider.value = slider.max;
    }
    num.textContent = slider.value;
  }, 100);
});

resetBtn.addEventListener("click", () => {
  reset();
});

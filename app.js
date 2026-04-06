const adviceIdNumber = document.getElementById("advice-id-number");
const adviceText = document.getElementById("advice-text");
const generateBtn = document.getElementById("generate-btn");
async function fetchNewAdvice() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice");

    const data = await response.json();
    adviceIdNumber.innerText = data.slip.id;
    adviceText.innerText = `"${data.slip.advice}"`;
  } catch (error) {
    console.error("რჩევის წამოღება ვერ მოხერხდა:", error);
  }
}

generateBtn.addEventListener("click", fetchNewAdvice);
fetchNewAdvice();

document.addEventListener("DOMContentLoaded", () => {
    const speedRange = document.getElementById("speedRange");
    const speedValue = document.getElementById("speedValue");
    const statusText = document.getElementById("statusText");
    const startBtn = document.getElementById("startBtn");
    const stopBtn = document.getElementById("stopBtn");
    const showHtml = document.getElementById("showHtml");

    speedRange.addEventListener("input", () => {
        speedValue.textContent = speedRange.value;
    });

    startBtn.addEventListener("click", () => {
        statusText.textContent = "Status: Menjawab form...";
        statusText.classList.add("text-purple-400");
    });

    stopBtn.addEventListener("click", () => {
        statusText.textContent = "Status: Dihentikan.";
        statusText.classList.remove("text-purple-400");
        statusText.classList.add("text-red-400");
    });

    showHtml.addEventListener("click", async () => {
        let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        chrome.scripting.executeScript(
            {
                target: { tabId: tab.id },
                func: () => {
                    const question = document.querySelectorAll('div[role="listitem"]');

                    const questions = [];
                    question.forEach(el => {
                        const title = el.querySelector('div[role="heading"]') ? el.querySelector('div[role="heading"]').innerText : '';
                        const options = [];
                        el.querySelectorAll('span[role="presentation"] .zwllIb').forEach(opt => {
                            const label = opt.querySelector('label');
                            
                            options.push(opt.innerText);
                        });
                        questions.push({ title, options });
                    });
                    console.log(questions);

                    return {
                        question: Array.from(question).map(el => el.outerHTML)
                    };
                }
            },
            (results) => {
                const response = results[0].result;
                statusText.textContent = `Jumlah pertanyaan di page: ${response.question.length}`;
            }
        );
    });

    async function askAI(text) {
        const response = await fetch("https://api.zenzxz.my.id/ai/gpt4o?prompt=" + encodeURIComponent(text), {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });
        return await response.json();
    }
});

const inputSection = document.getElementById("input-section");
const resultSection = document.getElementById("result-section");

const userInput = document.getElementById("user-input");
const originalText = document.getElementById("original-text");
const translatedText = document.getElementById("translated-text");

const translateBtn = document.getElementById("translate-btn");
const startOverBtn = document.getElementById("start-over-btn");

const exploreBtn = document.getElementById("explore-btn");

const explanationSection = document.getElementById("explanation-section");
const vocabulary = document.getElementById("vocabulary");
const alternatives = document.getElementById("alternatives");
const examples = document.getElementById("examples");

//speak functions

function speakText(text) {

    const speakBtn = document.createElement("button");
    speakBtn.textContent = "🔊";
    speakBtn.classList.add("speak-btn");
    speakBtn.addEventListener("click", () => {
                const utterance = new SpeechSynthesisUtterance(text);

                const language = document.querySelector('input[name="language"]:checked').value;
                const speechLanguages = {
                    Korean: "ko-KR",
                    Turkish: "tr-TR",
                    Japanese: "ja-JP"
                };
                utterance.lang = speechLanguages[language] || "ko-KR";
                // Play the speech here
                window.speechSynthesis.speak(utterance);});
    return speakBtn
}

function createTextComponent(text, className,withSpeaker = true,tagName = "p") {
    const textElement = document.createElement(tagName);

    textElement.classList.add(className);
    textElement.textContent = text;

    if (withSpeaker){
        const row = document.createElement("div");
        const speakBtn = speakText(text);

        row.classList.add("speech-row")
        
        row.appendChild(textElement);
        row.appendChild(speakBtn);

        return row
    }

    return textElement;
}


//API function for Explore button
function renderExplain(data){

    //render Useful Vocabulary
        vocabulary.innerHTML = "";
        data.vocabulary.forEach(element => {

            const vocabCard = document.createElement("div");
            vocabCard.classList.add("vocab-card");

            const expressionRow = createTextComponent(element.expression,"vocab-expression",true,"h4")
            const explainItem = createTextComponent(element.explanation,"vocab-explanation",false)
            const exampleItem = createTextComponent(element.example,"vocab-example",false);

            vocabCard.appendChild(expressionRow);
            vocabCard.appendChild(explainItem);
            vocabCard.appendChild(exampleItem);
            
            vocabulary.appendChild(vocabCard);
        });
        
    // render alternative examples
    alternatives.innerHTML = ""
        data.alternatives.forEach(element => {
            const alterItem = createTextComponent(element,"alternative-card")
            alternatives.appendChild(alterItem)
        });

    
    //render the examples
    examples.innerHTML = ""
    data.examples.forEach(element=>{
        const exampleCard = document.createElement("div")
        const sentenceRow = createTextComponent(element.sentence,"example-sentence")
        const translationItem = createTextComponent(element.translation,"example-translation",false)

        exampleCard.classList.add("example-card");
                
        exampleCard.appendChild(sentenceRow)
        exampleCard.appendChild(translationItem)
        examples.appendChild(exampleCard)
    })
}

//set loading function

function setLoading(isLoading, button = translateBtn, loadingText = "Translating...", idleText = "Translate") {
    button.disabled = isLoading;

    if (isLoading) {
        button.textContent = loadingText;
    } else {
        button.textContent = idleText;
    }
}


//Event Listeners Translate,Explore,Start Over
translateBtn.addEventListener("click", async function() {
    const text = userInput.value.trim();
    //input validation
    if (!text) return;
    originalText.textContent = text;

    const selectedLanguage = document.querySelector('input[name="language"]:checked').value;
    try{
        setLoading(true)
        const response = await fetch("/api/translate",{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body:JSON.stringify({text :text, language: selectedLanguage})
        })
        
        if(!response.ok){
            throw new Error(data.message)
        }
        const data = await response.json()
        originalText.textContent = text;
        translatedText.textContent = data.translation
        const speakBtn = speakText(data.translation);
        speakBtn.setAttribute("aria-label", "Speak translated text");
        translatedText.appendChild(speakBtn);
        inputSection.style.display = "none";
        resultSection.style.display = "block";
    } catch(e){
        console.log(e)
        alert("Something went wrong. Please try again!");
    }finally{
        setLoading(false)
    }
    
});

exploreBtn.addEventListener("click", async function(){
    setLoading(true, exploreBtn, "Generating...", "Explain ✨");
    try{
        const response = await fetch("/api/explain",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                originalText:originalText.textContent,
                translation:translatedText.textContent,
                language: document.querySelector('input[name="language"]:checked').value
            })
        })

        if(!response.ok){
            throw new Error("Could not generate explanation.")
        }

        const data = await response.json();
        const explanationData = data.explanation;
        renderExplain(explanationData)
        explanationSection.style.display = "block";

    }catch(e){
        console.log(e)
    }finally{
        setLoading(false, exploreBtn, "Generating...", "Explain ✨");
    }
})

startOverBtn.addEventListener("click", function() {
    resultSection.style.display = "none";
    inputSection.style.display = "block";
    explanationSection.style.display = "none";

    userInput.value = "";
    originalText.textContent = "";
    translatedText.textContent = "";
    vocabulary.innerHTML = "";
    alternatives.innerHTML = "";
    examples.innerHTML = "";
});

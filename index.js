// details Word 
const createElements = (arr) => {
    const htmlElemenst = arr.map((el) => `<span class="btn">${el}</span>`);
    return htmlElemenst.join(" ");
}
// spinner
const manageSpinner = (status) => {
    if (status == true) {
        document.getElementById("spinner").classList.remove("hidden")
        document.getElementById("word-container").classList.add("hidden")
    }
    else {
        document.getElementById("spinner").classList.add("hidden")
        document.getElementById("word-container").classList.remove("hidden")
    }
}
// sound
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}
const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((data) => displayLesson(data.data))
};
const removeActive = () => {
    const lessonButton = document.querySelectorAll(".lessonBtn")
    lessonButton.forEach(btn => btn.classList.remove("active"))
}
const loadLevelWord = (id) => {
    manageSpinner(true)
    // console.log(id)
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    // console.log(url)
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            removeActive() //remove all active class
            const clickBtn = document.getElementById(`lesson-btn-${id}`)
            clickBtn.classList.add("active")
            displayLevelWord(data.data);
        })
};
const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data)
};
const displayWordDetails = (word) => {
    // console.log(word)
    const detailsContainer = document.getElementById("details-container");

    //     "status": true,
    // "message": "successfully fetched a word details",
    // "data": {
    // "word": "Eager",
    // "meaning": "আগ্রহী",
    // "pronunciation": "ইগার",
    // "level": 1,
    // "sentence": "The kids were eager to open their gifts.",
    // "points": 1,
    // "partsOfSpeech": "adjective",
    // "synonyms": [
    // "enthusiastic",
    // "excited",
    // "keen"
    // ],
    // "id": 5
    detailsContainer.innerHTML = `
                <div class="">
                    <h2 class="font-bold">${word.word} (<i class="fa-solid fa-microphone"></i>:${word.pronunciation})</h2>
                </div>
                <div>
                    <h2 class="font-bold">meaning</h2>
                    <p>${word.meaning}</p>
                </div>
                <div>
                    <h2 class=" font-bold">Example</h2>
                    <p>${word.sentence}</p>
                </div>
                <div>
                    <h2 class=" font-bold">সমার্থক শব্দ গুলো</h2>
                    <div >
                       ${createElements(word.synonyms)}
                    </div>
                </div>
            </div>
            <div class="modal-action">
                <form method="dialog">
                    <!-- if there is a button in form, it will close the modal -->
                    <button class="btn">Close</button>
                </form>
            </div>
    `
    document.getElementById("word_modal").showModal();
}
// {
//     "id": 4,
//         "level": 5,
//             "word": "Diligent",
//                 "meaning": "পরিশ্রমী",
//                     "pronunciation": "ডিলিজেন্ট"
// },

const displayLevelWord = (words) => {
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";

    // empty words
    if (words.length == 0) {
        wordContainer.innerHTML = `
        <div class="text-center col-span-full space-y-2 ">
        <div><img class="mx-auto" src="assets/alert-error.png"alt=""></div>
        <p class="font-bangla text-xl">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h2 class="font-bold text-3xl">নেক্সট Lesson এ যান</h2>
        </div>
        `;
        manageSpinner(false);
        return;
    }
    words.forEach(word => {
        // console.log(word)

        const card = document.createElement("div");
        card.innerHTML = `
            <div class="bg-white rounded-sm py-10 px-5  text-center space-y-4 ">
            <h2 class="font-bold text-2xl">${word.word ? word.word : "অর্থ পাওয়া যায়নি"}</h2>
            <p class="font-semibold">Meaning /Pronounciation</p>
            <p class="font-medium text-2xl font-bangla">${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "অর্থ পাওয়া যায়নি"}</p>
            <div class="flex justify-between items-center " >
                <button onclick="loadWordDetail(${word.id})" class="btn w-4 h-7 bg-[#1A91FF10] hover:bg-[#1a90ff88]"><i class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="btn w-4 h-7 bg-[#1A91FF10] hover:bg-[#1a90ff88]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        `
        wordContainer.append(card)
    });
    manageSpinner(false);
}
const displayLesson = (lessons) => {
    // console.log(lessons)
    // 1..get the container & empty
    const lavelContainer = document.getElementById("lavel-container");
    lavelContainer.innerHTML = "";
    // 2..get into every lesson
    for (let lesson of lessons) {
        // console.log(lesson);
        // 3..create elements
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
            <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline text-[#422AD5] lessonBtn"><img src="./assets/fa-book-open.png" alt=""> Lesson- ${lesson.level_no}</button>
        `
        // 4..append into container
        lavelContainer.append(btnDiv);
    }
};
loadLessons();
// search
document.getElementById("btn-search").addEventListener("click", () => {
    removeActive();
    const input = document.getElementById("input-search");
    const searchValue = input.value.trim().toLowerCase();
    // console.log(searchValue)
    fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
        const allWords = data.data;
        const filterWords = allWords.filter((word) => word.word.toLowerCase().includes(searchValue));
        displayLevelWord(filterWords);
    });
});
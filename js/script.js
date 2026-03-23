function extractNumbers(str) {
    return str.match(/\d+/g)?.map(Number) || [];
}
console.log(extractNumbers("a1fg5hj6"));


function fibonacci(a = 0, b = 1) {
    if (a > 144) return;

    console.log(a);
    setTimeout(() => {
        fibonacci(b, a + b);
    }, 1000);
}

fibonacci();

 
 
 
 const btnColor = document.getElementById("buttonsCol")

btnColor.addEventListener('click', (event) => {
    if(event.target.tagName === "BUTTON"){
        document.body.style.backgraundColor = event.target.textContent;
    }
})
async function FetchTitle() {
    try{
        const response = await fetch("https://fakestoreapi.com/products")
        const date = await response.json()
        date.forEach(items => {
            console.log(items.title);
        });
    }catch (error){
        console.error(error);
    }
};
FetchTitle()


async function fetchData() {
    try {
        const response = await fetch("data.json");
        const data = await response.json();

        console.log(data);
    } catch (error) {
        console.error("Ошибка:", error);
    }
}

document.getElementById("loadData").addEventListener("click", fetchData);


let count = 0;
const counter = document.getElementById("counter");

const interval = setInterval(() => {
    count++;
    counter.textContent = count;

    if (count >= 100) {
        clearInterval(interval);
    }
}, 1)









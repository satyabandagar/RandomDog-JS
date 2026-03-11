// console.log("Hello!")

// setTimeout(()=>{
//     console.log("Satya time set is run");
// },5000);

// console.log("Hi Bro ");

// promise => is js object which represent task  will be 3 process to solve
// 1) pedding
// 2) filled/resolved
// 3) rejected

// const data = fetch("https://dog.ceo/api/breeds/image/random");

// data.then((data)=> data.json())
// .then((result)=>{
//   let image = result.message;
// }).catch((er)=>{
//     console.log(er);
// })

const btn = document.getElementById("btn");
const div = document.getElementById("div");
function image() {
  const imgApi = fetch("https://dog.ceo/api/breeds/image/random");

  imgApi
    .then((data) => {
      return data.json();
    })
    .then((data)=> {
        const img = document.createElement("img");
        const h1  = document.createElement("h1");

        h1.innerText = `Doggesh bhai is here! 😄`

        img.setAttribute("src",data.message);

        img.style.width="100%";
        img.style.height="90%";
        img.style.objectFit="cover";

        div.appendChild(h1);
        div.appendChild(img);

    }).catch((error)=>{
        console.log(`error img not found ${error}`)
    })
}

btn.addEventListener("click", image);

// let products = { laptop: 45000, iphone: 67000, mobilecover: 1200, tablet: 58999 };
// let discount = 1; 

// let getFinalPrices = (products, discount) => {
//     let finalPrices = {};

//     for (let key in products) {
//         let originalPrice = products[key];
//         let discountAmount = (originalPrice * discount) / 100;
//         finalPrices[key] = originalPrice - discountAmount;
//     }

//     return finalPrices;
// };

// console.log(getFinalPrices(products, discount));

// const para=document.getElementById("para");

// para.innerText="I am paragraph text from JS file";
// para.style.border="1px solid red"
// para.style.background="teal"
// para.style.color="white"

// const btndiv=document.getElementById("btn");
// const btn=document.createElement("button");
// btn.innerText="ClickMe..";
// btn.style.padding="10px";
// btn.style.border="none";
// btn.style.backgroundColor="green";
// btn.style.color="blue";
// btn.style.borderRadius="5px";
// btndiv.append(btn)


// btn.addEventListener("click",()=>{
//   console.log("clicked inside eventListener")
// })


// let form=document.getElementById("form");
// let btn=document.getElementById("btn");
// form.addEventListener("submit",(e)=>{
//   e.preventDefault();
//   let fullname=document.getElementById("fullname").value;
//   let email=document.getElementById("email").value;
//   let password=document.getElementById("password").value;

//   let obj={
//     fullname,email,password
//   }
//   console.log(obj);
// })



obj={
  name:"Arpan",
  uni:"ADTU",
  myFun:()=>{
    console.log(this.name)
    
  }
}

obj.myFun()
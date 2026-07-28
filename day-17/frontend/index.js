const fetchData=async()=>{
  const res=await fetch("http://localhost:8080/users");

  const response =await res.json();

  console.log(response)

  renderData(response)
}

function renderData(data){
  const parent =document.getElementById("container");
  data.forEach((el, i)=>{
    const  childDiv=document.createElement("div");
    childDiv.style.border="1px solid green";

    const name=document.createElement("p");
    name.innerText=`Name:- ${el.name}`;

    

    childDiv.append(name);
    parent.append(childDiv)
  })
}
fetchData();
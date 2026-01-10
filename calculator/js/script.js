const Clear=document.querySelector(".clear");
const Input=document.querySelector("#input");
const Solve=document.querySelectorAll(".solve")
const Number1=document.querySelectorAll(".num");
Clear.addEventListener("click",()=>{
    document.getElementById("input").value=" ";
})
Number1.forEach(Number=>{
    Number.addEventListener("click",()=>{
        document.getElementById("input").value+=Number.value;
    })
})
// Solve.addEventListener("click",()=>{
//     var x=document.getElementById("input").value
//     var y=eval(x)
//     document.getElementById("input").value=y
// })
const solution=()=>{
        var x=document.getElementById("input").value
        var y=eval(x)
        document.getElementById("input").value=y
}
Solve.forEach(solve=>{
    solve.addEventListener("click",()=>{
        solution()
    })
})  
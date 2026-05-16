let nombre=document.getElementById("nombre")
let estado=document.getElementById("estado")
let caja=document.getElementById("caja")
let arreglo=[]
let button=document.getElementById("button")
button.addEventListener("click",mostrar)
function mostrar(){
let n=nombre.value
let e=estado.value

const persona={
nombre:n,
estado:e
}
arreglo.push(persona)
caja.innerHTML=caja.innerHTML+
`<div>
<p>${persona.nombre}</p>
<p>${persona.estado}</p>
<hr>
</div>`

}

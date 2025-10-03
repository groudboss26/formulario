const protudos = JSON.parse(localStorage.getItem('produto')) || []

let principalElmento = document.getElementById('lista-de-protudos')

protudos.forEach(item => {
    let newLista = document.createElement('li')
    newLista.innerHTML = `Nome do produto: ${item.nome} <br>
    Preço: R$${item.preco} <br>
    Quantidade em estoque: ${item.quantidade}`

    principalElmento.appendChild(newLista)
})
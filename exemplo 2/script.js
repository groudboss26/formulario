document.getElementById('registrar').addEventListener('click', function(){

    let nameProduto = document.getElementById('nome').value
    let precoProduto = parseFloat(document.getElementById('preco').value)
    let quantidadeProduto = parseInt(document.getElementById('quantidade').value)

    const cadastroProduto = JSON.parse(localStorage.getItem('produto')) || []
    
    const produto = {
        nome: nameProduto,
        preco: precoProduto,
        quantidade: quantidadeProduto
    }
    cadastroProduto.push(produto)
    
    localStorage.setItem('produto',JSON.stringify(cadastroProduto));
    
    let resultado = document.getElementById('resultado')

    if(nameProduto && precoProduto && quantidadeProduto){
        resultado.innerHTML = 'Cadastro feito com sucesso!'
    }else{
        resultado.innerHTML = 'Preencha todos os campos!!'
    }
    
    document.getElementById('nome').value = ''
    document.getElementById('preco').value = ''
    document.getElementById('quantidade').value = ''
    setTimeout(() => {
        document.getElementById('resultado').innerHTML = '';
    },3000)
    
})

const teste = JSON.parse(localStorage.getItem('produto')) 
teste.forEach(item => console.log(item.nome,item.preco,item.quantidade))

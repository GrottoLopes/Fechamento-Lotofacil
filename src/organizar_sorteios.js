export function organizar_sorteios(resultados){
    const sorteios = [];
    //console.log(resultados)
    resultados.forEach(sorteio => {
        const numero = [];
        const bolas = Object.keys(sorteio).filter(item => item.includes('bola'))
        bolas.forEach(bola => numero.push(sorteio[bola]))
        sorteios.push({
            'data': sorteio.Data,
            'numeros': numero.sort((a,b) => a - b)
        })
    })
    return sorteios
}
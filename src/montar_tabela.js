export function montar_tabela(resultados){
    const tabela = Array.from({length:5}, () => Array(5).fill(0))
    resultados.forEach(sorteio => {
        const bolas = Object.keys(sorteio).filter(item => item.includes('bola'))
        bolas.forEach(bola => {
            //console.log('sorteio: ', sorteio)
            //console.log('bola: ', bola)
            const numero = sorteio[bola] - 1
            tabela[numero%5][Math.floor(numero/5)] = Number( tabela[numero%5][Math.floor(numero/5)]) + 1
        })
        
    });
    return(tabela)
}
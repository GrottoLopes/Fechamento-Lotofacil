import XLSX from 'xlsx'
import fs from 'fs'
import csv from 'csv-parser'
import { delimiter } from 'path'

let resultados = [];
fs.createReadStream('loto_facil.csv').pipe(csv({columns: true, delimiter: ';'})).on('data', async (dados) => {
    resultados.push(dados)
}).on('end', () => {
   //const table = (montar_tabela(resultados))
   const sorteios = organizar_sorteios(resultados)
   const frequencia = calcular_frequencia(sorteios)

   //console.log(table)
   //console.log (organizar_sorteios(resultados))
   console.log (frequencia[25])
})
//const doc = XLSX.readFile('loto_facil_asloterias_ate_concurso_3758_sorteio.xlsx')

function montar_tabela(resultados){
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

function organizar_sorteios(resultados){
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

function calcular_frequencia(resultados){
    const frequencia = Array(26).fill(0);
    for (const sorteio of resultados){
        for(const numero of sorteio.numeros){
            frequencia[numero] += 1;
        }
    }
    return frequencia
}
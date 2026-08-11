import fs from 'fs'
import csv from 'csv-parser'
import { delimiter } from 'path'
import { montar_tabela } from '../Fechamento-Lotofacil/src/montar_tabela.js'
import { calcular_frequencia } from './src/calcular_frequencia.js'
import { organizar_sorteios } from '../../Projetos/Fechamento-Lotofacil/src/organizar_sorteios.js'
import { obter_ultimos_sorteios } from './src/obter_ultimos_sorteios.js'


let resultados = [];
fs.createReadStream('./Dados/loto_facil.csv').pipe(csv({columns: true, delimiter: ';'})).on('data', async (dados) => {
    resultados.push(dados)
}).on('end', () => {
   //const table = (montar_tabela(resultados))
    const sorteios = organizar_sorteios(resultados)
    const frequencia = calcular_frequencia(sorteios)
    const ultimos_sorteios = obter_ultimos_sorteios(sorteios, 5)

   //console.log(table)
   //console.log (organizar_sorteios(resultados))
   console.log (frequencia)
   //console.log(ultimos_sorteios)
   console.log(calcular_frequencia(ultimos_sorteios))
})
//const doc = XLSX.readFile('loto_facil_asloterias_ate_concurso_3758_sorteio.xlsx')
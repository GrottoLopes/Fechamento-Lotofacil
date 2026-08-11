/**
 * RETORNAR OS ÚLTIMOS SORTEIOS
 * ENTRADA: QUANTIDADE DE SORTEIOS QUE DESEJA OBTER
 * SAIDA: TODOS O N SORTEIOS SOLICITADOS
 *
 */

export function obter_ultimos_sorteios(sorteios, quantidade){
    const resultado = sorteios.slice(sorteios.lenght-1, quantidade);
    return resultado
}
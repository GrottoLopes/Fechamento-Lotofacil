export function calcular_frequencia(resultados){
    const frequencia = Array(26).fill(0);
    for (const sorteio of resultados){
        for(const numero of sorteio.numeros){
            frequencia[numero] += 1;
        }
    }
    return frequencia
}
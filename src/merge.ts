function mergeTwo(a: number[], b: number[]) : number[] {
    const result: number[] = [];
    let i = 0;
    let j = 0;

    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            result.push(a[i]);
            i++
        } else {
            result.push(b[j]);
            j++;
        }
    }

    while (i < a.length) {
        result.push(a[i]);
        i++;
    }

    while (j < b.length) {
        result.push(b[j]);
        j++;
    }

    return result;
}




export function merge(
    collection_1: number[],
    collection_2: number[],
    collection_3: number[]
): number[] {
    const c3: number[] = [];
    for (let i = collection_3.length - 1; i >= 0; i--) {
        c3.push(collection_3[i]);
    }

    const merged12 = mergeTwo(collection_1, collection_2);
    return mergeTwo(merged12, c3);
}
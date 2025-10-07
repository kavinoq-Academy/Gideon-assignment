const numbers = [22, 67, 33, 96, 88, 72, 49, 11, 53];

const calculateSum = (arr) => {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}




function findMax(arr) {
    let max = arr[0];

    for (let numbers of arr) {
        if (numbers > max) {
            max = numbers;
        }
    } 
    return max;
}

const getCalculateSum = calculateSum(numbers);
const maxElement = findMax(numbers);
const average = getCalculateSum / numbers.length;

console.log(`Sum: ${getCalculateSum}, Average: ${average}, Max: ${maxElement}`);

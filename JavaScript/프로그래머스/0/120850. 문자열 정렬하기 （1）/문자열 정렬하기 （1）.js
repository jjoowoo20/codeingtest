function solution(my_string) {
    var answer = [];

    for(let i = 0; i < my_string.length; i++) {
        let c = my_string.charAt(i);

        if(!isNaN(c)) {
            answer.push(Number(c));
        }
    }

    answer.sort((a, b) => a - b);

    return answer;
}